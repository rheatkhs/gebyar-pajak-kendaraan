import type { BroadcastMessage } from '@/types';

class DualScreenSync {
    private channel: BroadcastChannel | null = null;
    private listeners: Array<(msg: BroadcastMessage) => void> = [];
    private channelName = 'gebyar_pajak_sync_channel';

    constructor() {
        if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
            this.channel = new BroadcastChannel(this.channelName);
            this.channel.onmessage = (event: MessageEvent<BroadcastMessage>) => {
                this.notify(event.data);
            };
        }

        // Storage event fallback for cross-window sync
        if (typeof window !== 'undefined') {
            window.addEventListener('storage', (event) => {
                if (event.key === 'gebyar_storage_sync' && event.newValue) {
                    try {
                        const parsed = JSON.parse(event.newValue) as { message: BroadcastMessage; timestamp: number };
                        if (parsed && parsed.message) {
                            this.notify(parsed.message);
                        }
                    } catch {
                        // ignore malformed payloads
                    }
                }
            });
        }
    }

    public send(message: BroadcastMessage) {
        // 1. Send via BroadcastChannel API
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
    }

    public subscribe(callback: (msg: BroadcastMessage) => void): () => void {
        this.listeners.push(callback);
        return () => {
            this.listeners = this.listeners.filter((cb) => cb !== callback);
        };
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
