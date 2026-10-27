import { Link, usePage } from '@inertiajs/react';
import {
    House,
    Sparkle,
    Faders,
    Television,
    Certificate,
    Medal,
    Gift,
    Trophy,
    Car,
    Motorcycle,
    IdentificationCard,
    ShieldCheck,
    ClockCounterClockwise,
    ClipboardText,
    Gear,
    Users,
    SquaresFour,
    BookOpen,
    GitBranch,
} from '@phosphor-icons/react';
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
        icon: House as any,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: GitBranch as any,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

// Legacy heroicon names → lucide names
const phosphorGroupIcons: Record<string, any> = {
    'Undian Pajak': Sparkle,
    'Pelaksanaan Undian': Sparkle,
    'Sistem Undian': Medal,
    'Data Wajib Pajak': Motorcycle,
    'Audit Trail': ShieldCheck,
    'Pengaturan': Gear,
};

const groupOrder: Record<string, number> = {
    'Undian Pajak': 1,
    'Pelaksanaan Undian': 1,
    'Sistem Undian': 2,
    'Data Wajib Pajak': 3,
    'Audit Trail': 4,
    'Pengaturan': 5,
};

const phosphorItemIcons: Record<string, any> = {
    Dashboard: House,
    'Ruang Operator': Faders,
    'Layar Undian': Television,
    'Layar Panggung': Television,
    'Layar Panggung (LED)': Television,
    'Alokasi Hadiah': Gift,
    'Pemenang Sah': Trophy,
    'Wajib Pajak': IdentificationCard,
    'Wajib Pajak (Peserta)': IdentificationCard,
    'Audit Undian': ShieldCheck,
    'Log Aktivitas': ClockCounterClockwise,
    'Audit & Riwayat Undian': ClipboardText,
    User: Users,
    'Manajemen Pengguna': Users,
};

const itemUrlMap: Record<string, string> = {
    'Layar Undian': '/stage',
    'Layar Panggung': '/stage',
    'Layar Panggung (LED)': '/stage',
};

const getPhosphorIcon = (title?: string, isGroup = false): any => {
    if (isGroup && title && phosphorGroupIcons[title]) {
        return phosphorGroupIcons[title];
    }
    if (!isGroup && title && phosphorItemIcons[title]) {
        return phosphorItemIcons[title];
    }
    return SquaresFour;
};

const toNavItem = (item: any): NavItem => {
    const isGroup = item.type === 'group' || (item.items && Array.isArray(item.items));
    return {
        type: item.type,
        title: item.title,
        href: item.url,
        url: item.url,
        icon: getPhosphorIcon(item.title, isGroup),
        badge: item.badge || item.navigationBadge,
        badgeCount: item.badgeCount || item.navigationBadgeCount,
        badgeColor: item.badgeColor || item.navigationBadgeColor,
        items: item.items?.map((sub: any) => {
            const targetUrl = itemUrlMap[sub.title] || sub.url;
            return {
                type: sub.type,
                title: sub.title,
                href: targetUrl,
                url: targetUrl,
                icon: getPhosphorIcon(sub.title, false),
                badge: sub.badge,
                badgeCount: sub.badgeCount,
                badgeColor: sub.badgeColor,
            };
        }),
    };
};

interface AppSidebarProps {
    navigation?: any[];
    panel?: any;
    user?: any;
    children?: React.ReactNode;
}

export default function AppSidebar({ navigation, panel: panelProp, user }: AppSidebarProps = {}) {
    const page = usePage();
    const panel = panelProp || (page.props.panel as any) || {};

    const rawNav: any[] = navigation || (panel?.navigation && Array.isArray(panel.navigation) ? panel.navigation : []);
    const mainNavItems: NavItem[] = (rawNav.length > 0 ? rawNav.map(toNavItem) : defaultMainNavItems).sort((a, b) => {
        const orderA = a.type === 'group' ? (groupOrder[a.title] ?? 99) : 0;
        const orderB = b.type === 'group' ? (groupOrder[b.title] ?? 99) : 0;
        return orderA - orderB;
    });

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
                <NavUser user={user} />
            </SidebarFooter>
        </Sidebar>
    );
}

export { AppSidebar };
