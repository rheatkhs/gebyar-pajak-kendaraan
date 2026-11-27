import './bootstrap';
import { createInertiaApp } from '@inertiajs/react';
import LaraviltForms from '@laravilt/forms/app';
import { notify } from '@laravilt/notifications/app';
import LaraviltTables from '@laravilt/tables/app';
import LaraviltWidgets from '@laravilt/widgets/app';
import type { ComponentType } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';

type PageModule = { default: ComponentType<any> };

// Make notify globally available
if (typeof window !== 'undefined') {
    (window as any).notify = notify;
}

// Register the laravilt-* components used by the dynamic component renderers
LaraviltForms.register();
LaraviltTables.register();
LaraviltWidgets.register();

const appName = import.meta.env.VITE_APP_NAME || 'Gebyar Pajak Kendaraan Bermotor';

const PANEL_PAGES = '../../vendor/laravilt/panel/resources/react/pages';
const AUTH_PAGES = '../../vendor/laravilt/auth/resources/react/Pages';
const AI_PAGES = '../../vendor/laravilt/ai/resources/react/pages';

const appPages = import.meta.glob<PageModule>([
    './Pages/**/*.tsx',
    './pages/**/*.tsx',
]);
const panelPages = import.meta.glob<PageModule>(
    '../../vendor/laravilt/panel/resources/react/pages/**/*.tsx',
);
const authPages = import.meta.glob<PageModule>(
    '../../vendor/laravilt/auth/resources/react/Pages/**/*.tsx',
);
const aiPages = import.meta.glob<PageModule>(
    '../../vendor/laravilt/ai/resources/react/pages/**/*.tsx',
);

const pages: Record<string, () => Promise<PageModule>> = {
    ...appPages,
    ...panelPages,
    ...authPages,
    ...aiPages,
};

/**
 * Candidate files for a page name, in resolution order:
 * `laravilt-auth/*` → auth pages only; otherwise app → panel → auth → ai.
 */
function pageCandidates(name: string): string[] {
    if (name.startsWith('laravilt-auth/')) {
        return [`${AUTH_PAGES}/${name.replace('laravilt-auth/', '')}.tsx`];
    }

    const lower = name.toLowerCase();
    const capitalized = name.charAt(0).toUpperCase() + name.slice(1);

    return [
        `./Pages/${name}.tsx`,
        `./Pages/${capitalized}.tsx`,
        `./Pages/${lower}.tsx`,
        `./pages/${name}.tsx`,
        `./pages/${capitalized}.tsx`,
        `./pages/${lower}.tsx`,
        `${PANEL_PAGES}/${name}.tsx`,
        `${PANEL_PAGES}/${capitalized}.tsx`,
        `${AUTH_PAGES}/${name}.tsx`,
        `${AI_PAGES}/${name}.tsx`,
    ];
}

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: async (name) => {
        for (const path of pageCandidates(name)) {
            const page = pages[path];

            if (page) {
                return (await page()).default;
            }
        }

        // Case-insensitive fallback
        const lowerTarget = `/pages/${name.toLowerCase()}.tsx`;
        for (const [key, page] of Object.entries(pages)) {
            if (key.toLowerCase().endsWith(lowerTarget)) {
                return (await page()).default;
            }
        }

        throw new Error(`Page not found: ${name}`);
    },
    layout: (name) => {
        const lower = name.toLowerCase();
        // Laravilt vendor pages render their own layout (PanelLayout, auth layouts, ...)
        if (!(
            `./Pages/${name}.tsx` in appPages ||
            `./pages/${name}.tsx` in appPages ||
            `./pages/${lower}.tsx` in appPages ||
            `./Pages/${lower}.tsx` in appPages
        )) {
            return null;
        }

        switch (true) {
            case lower === 'welcome':
            case lower === 'stage':
            case lower === 'stagewinners':
            case lower === 'stageregionalwinners':
            case lower === 'operator':
            case lower === 'dashboard':
            case lower === 'panduan':
            case lower === 'berita-acara':
            case lower === 'participantlist':
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}
                <Toaster />
            </TooltipProvider>
        );
    },
    progress: {
        color: '#4B5563',
    },
});

// This will set light / dark mode on load...
initializeTheme();
