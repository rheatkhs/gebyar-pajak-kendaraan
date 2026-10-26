import { useEffect } from 'react';
import { router } from '@inertiajs/react';
import { toast } from 'sonner';

interface FlashPayload {
    success?: string;
    error?: string;
    warning?: string;
    info?: string;
    message?: string;
}

function showFlash(props: Record<string, unknown> | undefined) {
    if (!props || typeof props !== 'object' || !('flash' in props)) {
        return;
    }
    const flash = props.flash as FlashPayload | undefined;
    if (!flash || typeof flash !== 'object') {
        return;
    }

    if (flash.success) toast.success(flash.success);
    if (flash.error) toast.error(flash.error);
    if (flash.warning) toast.warning(flash.warning);
    if (flash.info) toast.info(flash.info);
    if (flash.message) toast(flash.message);
}

export function useFlashToast() {
    useEffect(() => {
        const routerWithPage = router as unknown as { page?: { props?: Record<string, unknown> } };
        if (typeof window !== 'undefined' && routerWithPage.page?.props) {
            showFlash(routerWithPage.page.props);
        }
        return router.on('navigate', (event) => {
            showFlash(event.detail.page.props as Record<string, unknown>);
        });
    }, []);
}
