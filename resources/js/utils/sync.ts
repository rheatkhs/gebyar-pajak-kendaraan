import type { BroadcastMessage } from '@/types';
import axios from 'axios';

class DualScreenSync {
    private channel: BroadcastChannel | null = null;
    private listeners: Array<(msg: BroadcastMessage) => void> = [];
    private channelName = 'gebyar_pajak_sync_channel';
    private eventSource: EventSource | null = null;
    private seenMessageIds: Set<string> = new Set();
    private lastEventId = 0;

    constructor() {
        if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
            this.channel = new BroadcastChannel(this.channelName);
            this.channel.onmessage = (event: MessageEvent<BroadcastMessage>) => {
                this.receive(event.data);
            };
        }

        // Storage event fallback for cross-window sync
        if (typeof window !== 'undefined') {
            window.addEventListener('storage', (event) => {
                if (event.key === 'gebyar_storage_sync' && event.newValue) {
                    try {
                        const parsed = JSON.parse(event.newValue) as { message: BroadcastMessage; timestamp: number };
                        if (parsed && parsed.message) {
                            this.receive(parsed.message);
                        }
                    } catch {
                        // ignore malformed payloads
                    }
                }
            });
        }
    }

    /**
     * Connect to Server-Sent Events (SSE) stream for multi-device LAN synchronization.
     */
    public connectSSE() {
        if (typeof window === 'undefined' || !('EventSource' in window) || this.eventSource) {
            return;
        }

        try {
            const url = `/stage/stream?last_id=${this.lastEventId}`;
            this.eventSource = new EventSource(url);

            this.eventSource.onmessage = (e: MessageEvent<string>) => {
                try {
                    const data = JSON.parse(e.data) as {
                        id: number;
                        msg_id?: string;
                        type: string;
                        payload: any;
                    };

                    if (data && data.id) {
                        this.lastEventId = Math.max(this.lastEventId, data.id);
                    }

                    if (data && data.type) {
                        const msg = {
                            type: data.type,
                            payload: data.payload,
                            msgId: data.msg_id,
                        } as BroadcastMessage;
                        this.receive(msg);
                    }
                } catch {
                    // ignore JSON parse error on heartbeat
                }
            };

            this.eventSource.onerror = () => {
                // EventSource will automatically attempt reconnection
            };
        } catch (err) {
            console.warn('SSE connection failed:', err);
        }
    }

    public disconnectSSE() {
        if (this.eventSource) {
            this.eventSource.close();
            this.eventSource = null;
        }
    }

    public send(message: BroadcastMessage) {
        // Assign a unique message ID to prevent duplicate handling across BroadcastChannel and SSE
        if (!message.msgId) {
            message.msgId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
        }

        // Remember our own sent message to avoid echo
        this.seenMessageIds.add(message.msgId);
        if (this.seenMessageIds.size > 200) {
            const oldest = Array.from(this.seenMessageIds).slice(0, 50);
            oldest.forEach((id) => this.seenMessageIds.delete(id));
        }

        // 1. Send via BroadcastChannel API (0ms on same machine)
        if (this.channel) {
            try {
                this.channel.postMessage(message);
            } catch {
                // fallback if channel fails
            }
        }

        // 2. Storage event fallback
        if (typeof window !== 'undefined' && window.localStorage) {
            try {
                const payload = JSON.stringify({
                    message,
                    timestamp: Date.now() + Math.random(),
                });
                window.localStorage.setItem('gebyar_storage_sync', payload);
            } catch {
                // ignore storage quota error
            }
        }

        // 3. Network broadcast for other devices on LAN (non-blocking)
        if (typeof window !== 'undefined') {
            axios.post('/operator/sync', {
                msg_id: message.msgId,
                type: message.type,
                payload: 'payload' in message ? message.payload : null,
            }).catch(() => {
                // Ignore if not logged in as operator (e.g. stage ping)
            });
        }
    }

    public subscribe(callback: (msg: BroadcastMessage) => void): () => void {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter((cb) => cb !== callback);
        };
    }

    private receive(message: BroadcastMessage) {
        if (!message || !message.type) return;

        // Deduplicate: if already seen this message ID, skip
        if (message.msgId && this.seenMessageIds.has(message.msgId)) {
            return;
        }

        if (message.msgId) {
            this.seenMessageIds.add(message.msgId);
            if (this.seenMessageIds.size > 200) {
                const oldest = Array.from(this.seenMessageIds).slice(0, 50);
                oldest.forEach((id) => this.seenMessageIds.delete(id));
            }
        }

        this.notify(message);
    }

    private notify(message: BroadcastMessage) {
        this.listeners.forEach((callback) => {
            try {
                callback(message);
            } catch {
                // prevent one listener error from breaking others
            }
        });
    }
}

export const sync = new DualScreenSync();

