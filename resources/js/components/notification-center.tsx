import { usePage } from '@inertiajs/react';
import { AlertCircle, AlertTriangle, Bell, BellOff, Check, CheckCheck, CheckCircle2, Info } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useLatest } from '@laravilt/support/composables/hooks';
import { useLocalization } from '@laravilt/support/composables/useLocalization';
import { notify } from '@laravilt/notifications/composables/useNotification';

export interface DatabaseNotification {
    id: string;
    type: string;
    title: string | null;
    body: string | null;
    icon: string | null;
    iconColor: string | null;
    status: 'info' | 'success' | 'warning' | 'danger';
    color: string | null;
    actions: any[];
    data: any;
    readAt: string | null;
    createdAt: string;
    humanTime: string;
}

export interface NotificationCenterProps {
    pollingInterval?: string | null;
}

const getStatusIcon = (status: string): ComponentType<{ className?: string }> => {
    switch (status) {
        case 'success':
            return CheckCircle2;
        case 'warning':
            return AlertTriangle;
        case 'danger':
            return AlertCircle;
        default:
            return Info;
    }
};

const getStatusColor = (status: string): string => {
    switch (status) {
        case 'success':
            return 'text-green-500';
        case 'warning':
            return 'text-yellow-500';
        case 'danger':
            return 'text-red-500';
        default:
            return 'text-blue-500';
    }
};

function getCsrfToken(): string {
    return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
}

export default function NotificationCenter({ pollingInterval = '30s' }: NotificationCenterProps) {
    const { trans } = useLocalization();
    const page = usePage();
    const pageProps = page.props as any;

    const panelPath: string = pageProps?.panel?.path || '';
    const hasDatabaseNotifications: boolean = pageProps?.panel?.hasDatabaseNotifications || false;
    const panelPolling: string | null | undefined = pageProps?.panel?.databaseNotificationsPolling;

    const pollingMs = useMemo(() => {
        const interval = pollingInterval || panelPolling || '30s';

        if (!interval) {
            return 30000;
        }

        const match = interval.match(/^(\d+)(s|m)?$/);

        if (!match) {
            return 30000;
        }

        const value = parseInt(match[1], 10);
        const unit = match[2] || 's';

        return unit === 'm' ? value * 60 * 1000 : value * 1000;
    }, [pollingInterval, panelPolling]);

    const latest = useLatest({ panelPath, hasDatabaseNotifications, pollingMs });

    const databaseNotifications = pageProps?.databaseNotifications as
        | { notifications: DatabaseNotification[]; unreadCount: number }
        | undefined;

    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotificationsState] = useState<DatabaseNotification[]>(
        () => databaseNotifications?.notifications || [],
    );
    const [unreadCount, setUnreadCountState] = useState<number>(() => databaseNotifications?.unreadCount || 0);

    const notificationsRef = useRef(notifications);
    const unreadCountRef = useRef(unreadCount);

    const setNotifications = useCallback((next: DatabaseNotification[]) => {
        notificationsRef.current = next;
        setNotificationsState(next);
    }, []);

    const setUnreadCount = useCallback((next: number) => {
        unreadCountRef.current = next;
        setUnreadCountState(next);
    }, []);

    const fetchNotifications = async () => {
        if (!latest.current.hasDatabaseNotifications) {
            return;
        }

        try {
            const response = await fetch(`/${latest.current.panelPath}/notifications`);
            const data = await response.json();
            setNotifications(data.notifications || []);
            setUnreadCount(data.unreadCount || 0);
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        }
    };

    const markAsRead = async (id: string) => {
        try {
            const response = await fetch(`/${latest.current.panelPath}/notifications/${id}/read`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrfToken(),
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const notification = notificationsRef.current.find((n) => n.id === id);

            if (notification && !notification.readAt) {
                const readAt = new Date().toISOString();
                setNotifications(notificationsRef.current.map((n) => (n.id === id ? { ...n, readAt } : n)));
                setUnreadCount(Math.max(0, unreadCountRef.current - 1));
            }
        } catch (error) {
            console.error('Failed to mark notification as read:', error);
            notify(trans('notifications::notifications.action_failed'), undefined, 'danger');
        }
    };

    const markAllAsRead = async () => {
        try {
            const response = await fetch(`/${latest.current.panelPath}/notifications/read-all`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrfToken(),
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const readAt = new Date().toISOString();
            setNotifications(notificationsRef.current.map((n) => ({ ...n, readAt })));
            setUnreadCount(0);
        } catch (error) {
            console.error('Failed to mark all notifications as read:', error);
            notify(trans('notifications::notifications.action_failed'), undefined, 'danger');
        }
    };

    const handleAction = async (notification: DatabaseNotification, action: any) => {
        if (!notification.readAt) {
            await markAsRead(notification.id);
        }

        if (action.method && action.route) {
            try {
                const response = await fetch(action.route, {
                    method: action.method,
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': csrfToken(),
                    },
                    body: action.data ? JSON.stringify(action.data) : undefined,
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                if (action.shouldCloseNotification) {
                    setIsOpen(false);
                }

                if (action.shouldMarkAsRead) {
                    await markAsRead(notification.id);
                }
            } catch (error) {
                console.error('Failed to execute action:', error);
                notify(trans('notifications::notifications.action_failed'), undefined, 'danger');
            }
        }
    };

    const latestFetch = useLatest(fetchNotifications);

    useEffect(() => {
        let pollingTimer: number | undefined;

        if (latest.current.hasDatabaseNotifications) {
            pollingTimer = window.setInterval(() => latestFetch.current(), latest.current.pollingMs);
        }

        return () => {
            clearInterval(pollingTimer);
        };
    }, [latestFetch]);

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative cursor-pointer" disabled={!hasDatabaseNotifications}>
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <Badge
                            variant="destructive"
                            className="absolute -top-1 -right-1 h-5 min-w-5 px-1 flex items-center justify-center text-xs rounded-full"
                        >
                            {unreadCount > 99 ? '99+' : unreadCount}
                        </Badge>
                    )}
                </Button>
            </SheetTrigger>

            <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
                <SheetHeader className="border-b p-4 pb-3">
                    <div className="flex items-center justify-between">
                        <SheetTitle className="flex items-center gap-2 text-base font-semibold">
                            <Bell className="h-4 w-4" />
                            {trans('notifications::notifications.title') || 'Notifikasi'}
                            {unreadCount > 0 && (
                                <Badge variant="secondary" className="text-xs">
                                    {unreadCount} belum dibaca
                                </Badge>
                            )}
                        </SheetTitle>
                        <div className="flex items-center gap-1">
                            {notifications.length > 0 && unreadCount > 0 && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={markAllAsRead}
                                    className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                                    title="Tandai semua sudah dibaca"
                                >
                                    <CheckCheck className="h-4 w-4 text-emerald-600" />
                                    <span>Tandai Semua Dibaca</span>
                                </Button>
                            )}
                        </div>
                    </div>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto">
                    {notifications.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                            <BellOff className="h-12 w-12 mb-3 opacity-40" />
                            <p className="text-sm font-medium">Tidak ada notifikasi</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-border">
                            {notifications.map((notification) => {
                                const StatusIcon = getStatusIcon(notification.status);

                                return (
                                    <div
                                        key={notification.id}
                                        onClick={() => {
                                            if (!notification.readAt) {
                                                void markAsRead(notification.id);
                                            }
                                        }}
                                        className={cn('group relative flex gap-3 p-4 transition-colors cursor-pointer', {
                                            'bg-muted/40 hover:bg-muted/60': !notification.readAt,
                                            'hover:bg-muted/30 opacity-80': !!notification.readAt,
                                        })}
                                    >
                                        {/* Unread indicator */}
                                        {!notification.readAt && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}

                                        <div className="flex-shrink-0 mt-0.5">
                                            <StatusIcon className={cn('h-5 w-5', getStatusColor(notification.status))} />
                                        </div>
                                        <div className="flex-1 min-w-0 text-start">
                                            <div className="flex items-start justify-between gap-2">
                                                <p
                                                    className={cn('text-sm leading-5', {
                                                        'font-semibold text-foreground': !notification.readAt,
                                                        'font-medium text-muted-foreground': !!notification.readAt,
                                                    })}
                                                >
                                                    {notification.title || 'Notifikasi'}
                                                </p>
                                                <div className="flex items-center gap-1 flex-shrink-0">
                                                    <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                                                        {notification.humanTime}
                                                    </span>
                                                    {!notification.readAt && (
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-6 w-6 text-muted-foreground hover:text-emerald-600 ml-1"
                                                            onClick={(event) => {
                                                                event.stopPropagation();
                                                                void markAsRead(notification.id);
                                                            }}
                                                            title="Tandai sudah dibaca"
                                                        >
                                                            <Check className="h-3.5 w-3.5" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                            {notification.body && (
                                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                                    {notification.body}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}

export { NotificationCenter };
