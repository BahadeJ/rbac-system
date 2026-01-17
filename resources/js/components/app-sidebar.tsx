import { Link, usePage } from '@inertiajs/react';

import {
    ArrowLeftRight,
    BookOpen,
    Clipboard,
    ClipboardCheck,
    Folder,
    LayoutGrid,
    Users,
} from 'lucide-react';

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
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';

import AppLogo from './app-logo';

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props as any;
    const permissions: string[] = auth?.permissions || [];

    const allNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: 'Users',
            href: '/users',
            icon: Users,
            permission: 'user.view',
        },

        {
            title: 'Groups',
            href: '/roles',
            icon: Folder,
            permission: 'user.create',
        },

        {
            title: 'Transactions',
            href: '/transactions',
            icon: ArrowLeftRight,
            permission: 'transaction.view',
        },

        {
            title: 'Reports',
            href: '/reports',
            icon: Clipboard,
            permission: 'report.view',
        },

        {
            title: 'Audit',
            href: '/audit-logs',
            icon: ClipboardCheck,
            permission: 'user.view',
        },
    ];

    const mainNavItems = allNavItems.filter(
        (item) => !item.permission || permissions.includes(item.permission),
    );

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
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
