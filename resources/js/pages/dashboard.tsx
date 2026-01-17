import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

interface Stats {
    role: string;
    view_type: 'system' | 'personal';

    pending_count?: number;
    total_users?: number;
    today_volume?: string;

    my_pending?: number;
    my_approved?: number;
    my_rejected?: number;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard().url },
];

export default function Dashboard({ stats }: { stats: Stats }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="rounded-xl border border-sidebar-border/70 bg-sidebar-accent/5 p-6 dark:border-sidebar-border">
                    <h1 className="text-xl font-bold">Overview</h1>
                    <p className="text-sm text-muted-foreground">
                        Logged in as:{' '}
                        <span className="font-semibold text-blue-500">
                            {stats.role}
                        </span>
                    </p>
                </div>

                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    {stats.view_type === 'system' && (
                        <>
                            <StatCard
                                title="Pending Approvals"
                                value={stats.pending_count}
                                color="text-yellow-500"
                                desc="System-wide waiting"
                            />
                            <StatCard
                                title="Total Users"
                                value={stats.total_users}
                                color="text-foreground"
                                desc="Active accounts"
                            />
                            <StatCard
                                title="Today's Volume"
                                value={`₱${Number(stats.today_volume).toLocaleString()}`}
                                color="text-green-500"
                                desc="System-wide volume"
                            />
                        </>
                    )}

                    {stats.view_type === 'personal' && (
                        <>
                            <StatCard
                                title="My Pending"
                                value={stats.my_pending}
                                color="text-yellow-500"
                                desc="Your queue"
                            />
                            <StatCard
                                title="Processed Today"
                                value={stats.my_approved}
                                color="text-green-500"
                                desc="Your approvals"
                            />
                            <StatCard
                                title="Rejected"
                                value={stats.my_rejected}
                                color="text-red-500"
                                desc="Your rejections"
                            />
                        </>
                    )}
                </div>

                <div className="relative min-h-[50vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <div className="absolute top-4 left-4 z-10">
                        <h3 className="text-sm font-medium text-muted-foreground">
                            Analytics Preview
                        </h3>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

function StatCard({
    title,
    value,
    color,
    desc,
}: {
    title: string;
    value: any;
    color: string;
    desc: string;
}) {
    return (
        <div className="relative overflow-hidden rounded-xl border border-sidebar-border/70 bg-sidebar p-6 dark:border-sidebar-border">
            <dt className="truncate text-sm font-medium text-muted-foreground">
                {title}
            </dt>
            <dd className={`mt-2 text-3xl font-bold tracking-tight ${color}`}>
                {value}
            </dd>
            <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
        </div>
    );
}
