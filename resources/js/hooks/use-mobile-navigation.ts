import { useCallback } from 'react';

export function useMobileNavigation() {
    return useCallback(() => {
        // cleanup mobile navigation state on route change
    }, []);
}
