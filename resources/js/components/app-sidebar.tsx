import { Link, usePage } from '@inertiajs/react';
import { resolveIcon } from '@laravilt/support/lib/icons';
import type { LucideIcon } from 'lucide-react';
import { BookOpen, FolderGit2, House, LayoutGrid } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';

/**
 * Fallback dashboard URL for non-panel pages. The Vue stub uses the Wayfinder `admin.dashboard`
 * route, which only exists when the panel id is "admin"; a literal keeps this file compiling
 * for any panel id.
 */
const DEFAULT_DASHBOARD_URL = '/admin';

// Default navigation items for non-panel pages
const defaultMainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: DEFAULT_DASHBOARD_URL,
        icon: LayoutGrid,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

// Legacy heroicon names → lucide names
const heroiconMap: Record<string, string> = {
    'heroicon-o-home': 'House',
    'heroicon-o-user': 'User',
    'heroicon-o-users': 'Users',
    'heroicon-o-cog': 'Settings',
    'heroicon-o-chart-bar': 'ChartBar',
    'heroicon-o-document-text': 'FileText',
    'heroicon-o-folder': 'Folder',
    'heroicon-o-shopping-cart': 'ShoppingCart',
};

const groupIconMap: Record<string, string> = {
    'Undian Pajak': 'Sparkles',
    'Pelaksanaan Undian': 'Sparkles',
    'Sistem Undian': 'Trophy',
    'Data Wajib Pajak': 'Users',
    'Audit Trail': 'ShieldCheck',
    'Pengaturan': 'Settings',
};

const itemIconMap: Record<string, string> = {
    'Ruang Operator': 'PlayCircle',
    'Layar Panggung': 'Tv',
    'Layar Panggung (LED)': 'Tv',
    'Berita Acara': 'FileText',
    'Berita Acara Undian': 'FileText',
    'Audit & Riwayat Undian': 'ShieldCheck',
    'Wajib Pajak (Peserta)': 'Car',
    'Alokasi Hadiah': 'Trophy',
    'Pemenang Sah': 'Award',
    'User': 'UserCog',
    'Manajemen Pengguna': 'UserCog',
};

const groupOrder: Record<string, number> = {
    'Undian Pajak': 1,
    'Pelaksanaan Undian': 1,
    'Sistem Undian': 2,
    'Data Wajib Pajak': 3,
    'Audit Trail': 4,
    'Pengaturan': 5,
};

// Get Lucide icon component from icon name
const getIconComponent = (iconName: string | null | undefined): LucideIcon => {
    if (!iconName) {
        return House;
    }

    if (iconName.startsWith('heroicon-o-')) {
        return resolveIcon(heroiconMap[iconName] || 'LayoutGrid') ?? House;
    }

    return resolveIcon(iconName) ?? House;
};

const resolveItemIconName = (iconName: string | null | undefined, title: string): string => {
    if (iconName && iconName !== 'LayoutGrid' && iconName !== 'File') {
        return iconName;
    }
    if (title.includes('Audit') || title.includes('Riwayat') || title.includes('Log')) {
        return 'ShieldCheck';
    }
    if (title.includes('Operator')) {
        return 'PlayCircle';
    }
    if (title.includes('Panggung') || title.includes('Stage')) {
        return 'Tv';
    }
    if (title.includes('Berita') || title.includes('Acara')) {
        return 'FileText';
    }
    if (title.includes('Hadiah') || title.includes('Prize')) {
        return 'Trophy';
    }
    if (title.includes('Pemenang') || title.includes('Winner')) {
        return 'Award';
    }
    if (title.includes('Wajib') || title.includes('Pajak') || title.includes('Peserta') || title.includes('Participant')) {
        return 'Users';
    }
    if (title.includes('User') || title.includes('Pengguna')) {
        return 'UserCog';
    }
    return itemIconMap[title] || iconName || 'LayoutGrid';
};

const toNavItem = (item: any): NavItem => {
    const isGroup = item.type === 'group' || (item.items && Array.isArray(item.items));
    let iconName = item.icon;
    if (!iconName || iconName === 'LayoutGrid') {
        iconName = isGroup ? (groupIconMap[item.title] || 'LayoutGrid') : resolveItemIconName(item.icon, item.title);
    }
    return {
        type: item.type,
        title: item.title,
        href: item.url,
        url: item.url,
        icon: getIconComponent(iconName),
        badge: item.badge || item.navigationBadge,
        badgeCount: item.badgeCount || item.navigationBadgeCount,
        badgeColor: item.badgeColor || item.navigationBadgeColor,
        items: item.items?.map((sub: any) => {
            const subIcon = resolveItemIconName(sub.icon, sub.title);
            return {
                type: sub.type,
                title: sub.title,
                href: sub.url,
                url: sub.url,
                icon: getIconComponent(subIcon),
                badge: sub.badge,
                badgeCount: sub.badgeCount,
                badgeColor: sub.badgeColor,
            };
        }),
    };
};

export function AppSidebar() {
    // Get panel data from Inertia shared props
    const panel = usePage().props.panel as any;

    const rawNav: any[] = panel?.navigation && Array.isArray(panel.navigation) ? panel.navigation : [];
    const mainNavItems: NavItem[] = (rawNav.length > 0 ? rawNav.map(toNavItem) : defaultMainNavItems).sort((a, b) => {
        const orderA = a.type === 'group' ? (groupOrder[a.title] ?? 99) : 0;
        const orderB = b.type === 'group' ? (groupOrder[b.title] ?? 99) : 0;
        return orderA - orderB;
    });

    // Dashboard URL - use panel path if available
    const dashboardHref = panel?.path
        ? `/${panel.path}`
        : DEFAULT_DASHBOARD_URL;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardHref} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
