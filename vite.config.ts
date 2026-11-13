import inertia from '@inertiajs/vite';
import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, lazyPlugins } from 'vite-plus';

/**
 * Laravilt packages ship their React sources in vendor/laravilt/<package>/resources/react
 * and are consumed as source through these aliases.
 */
const laraviltPackages = [
    'panel',
    'widgets',
    'forms',
    'tables',
    'actions',
    'infolists',
    'notifications',
    'schemas',
    'support',
    'auth',
    'ai',
];

function laraviltResolver() {
    const exts = ['', '.tsx', '.ts', '.jsx', '.js', '/index.tsx', '/index.ts', '/index.js', '/app.tsx', '/app.ts'];
    return {
        name: 'laravilt-resolver',
        enforce: 'pre' as const,
        resolveId(id: string) {
            if (id === '@laravilt/panel/components/PanelSidebar') {
                return resolve(__dirname, 'resources/js/components/app-sidebar.tsx').replace(/\\/g, '/');
            }
            if (id === '@laravilt/notifications/components/NotificationCenter') {
                return resolve(__dirname, 'resources/js/components/notification-center.tsx').replace(/\\/g, '/');
            }
            const match = id.match(/^@laravilt\/([^/]+)(?:\/(.*))?$/);
            if (!match) return null;
            const [, pkg, subpath] = match;
            const base = resolve(__dirname, 'vendor/laravilt', pkg, 'resources/react').replace(/\\/g, '/');
            const fullPath = subpath ? `${base}/${subpath}` : base;
            for (const ext of exts) {
                const target = fullPath + ext;
                if (existsSync(target)) {
                    return target;
                }
            }
            return null;
        },
    };
}

export default defineConfig({
    plugins: [
        laraviltResolver(),
        ...lazyPlugins(() => [
            laravel({
                input: ['resources/css/app.css', 'resources/js/app.tsx'],
                refresh: true,
                fonts: [
                    bunny('Instrument Sans', {
                        weights: [400, 500, 600],
                    }),
                ],
            }),
            inertia(),
            react(),
            babel({
                presets: [reactCompilerPreset()],
            }),
            tailwindcss(),
            wayfinder({
                formVariants: true,
            }),
        ]),
    ],
    resolve: {
        alias: {
            '@': resolve(__dirname, 'resources/js'),
            '@laravilt/panel/components/PanelSidebar': resolve(__dirname, 'resources/js/components/app-sidebar'),
            ...Object.fromEntries(
                laraviltPackages.map((name) => [
                    `@laravilt/${name}`,
                    resolve(__dirname, `vendor/laravilt/${name}/resources/react`),
                ]),
            ),
        },
        // Keep vendor/laravilt/* paths as-is (composer path repositories are symlinks),
        // so package sources resolve node_modules from the application.
        preserveSymlinks: true,
        dedupe: ['react', 'react-dom', '@inertiajs/react'],
    },
    optimizeDeps: {
        include: ['@inertiajs/react', 'react', 'react-dom'],
    },
    server: {
        host: '0.0.0.0',
        port: 5173,
        watch: {
            ignored: [
                '**/.agents/**',
                '**/.claude/**',
                '**/.cursor/**',
                '**/.junie/**',
                '**/vendor/**',
            ],
        },
    },
    lint: {
        ignorePatterns: [
            'vendor/**',
            'node_modules/**',
            'public/**',
            'bootstrap/ssr/**',
            'tailwind.config.js',
            'resources/js/actions/**',
            'resources/js/components/ui/*',
            'resources/js/routes/**',
            'resources/js/wayfinder/**',
        ],
        options: {
            denyWarnings: true,
            typeAware: true,
        },
    },
    fmt: {
        printWidth: 80,
        tabWidth: 4,
        singleQuote: true,
        semi: true,
        singleAttributePerLine: false,
        htmlWhitespaceSensitivity: 'css',
        ignorePatterns: [
            '.github/**',
            'composer.json',
            'vendor/**',
            'resources/js/components/ui/*',
            'resources/views/mail/*',
        ],
        sortTailwindcss: {
            functions: ['clsx', 'cn', 'cva'],
            entryPoint: 'resources/css/app.css',
        },
    },
});
