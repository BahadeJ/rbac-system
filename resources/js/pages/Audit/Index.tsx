import { Pagination } from '@/components/ui/pagination';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

interface Log {
    id: number;
    action: string;
    description: string;
    created_at: string;
    user: {
        name: string;
        email: string;
    };
}

interface Props {
    logs: {
        data: Log[];
        links: any[];
    };
}

export default function AuditIndex({ logs }: Props) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Audit Logs', href: '/audit-logs' }]}>
            <Head title="Audit Trails" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="mx-auto w-full max-w-5xl rounded-xl border border-[#18181b] bg-[#09090b] p-6">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-white">
                            Audit Trails
                        </h1>
                        <p className="text-zinc-400">
                            System-wide security and activity logs.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-lg border border-[#18181b]">
                        <table className="min-w-full divide-y divide-[#18181b]">
                            <thead className="bg-[#18181b]">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        User
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Action
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Description
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-zinc-400 uppercase">
                                        Time
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#18181b] bg-[#09090b]">
                                {logs.data.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-4 text-center text-zinc-500"
                                        >
                                            No logs found.
                                        </td>
                                    </tr>
                                ) : (
                                    logs.data.map((log) => (
                                        <tr
                                            key={log.id}
                                            className="transition-colors hover:bg-[#18181b]/50"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-white">
                                                    {log.user?.name ||
                                                        'Unknown'}
                                                </div>
                                                <div className="text-xs text-zinc-500">
                                                    {log.user?.email}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center rounded-full bg-blue-900/30 px-2.5 py-0.5 text-xs font-medium text-blue-400">
                                                    {log.action}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-zinc-300">
                                                {log.description}
                                            </td>
                                            <td className="px-6 py-4 text-right font-mono text-xs text-zinc-500">
                                                {new Date(
                                                    log.created_at,
                                                ).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex justify-end">
                        <Pagination links={logs.links} />
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
