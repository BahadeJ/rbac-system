import { PrintableReport } from '@/components/printable-report';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

interface DailyVolume {
    date: string;
    total: string;
}

interface TellerStat {
    user_id: number;
    count: number;
    total: string;
    user: {
        name: string;
        email: string;
    };
}

interface Props {
    dailyVolume: DailyVolume[];
    tellerPerformance: TellerStat[];
}

export default function Index({ dailyVolume, tellerPerformance }: Props) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Reports', href: '/reports' }]}>
            <Head title="Financial Reports" />

            <PrintableReport
                title="Financial Reports"
                subtitle="System-wide analytics and performance metrics."
            >
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-xl border border-[#18181b] bg-[#09090b] p-6">
                        <h2 className="mb-4 text-lg font-semibold text-white">
                            7-Day Volume
                        </h2>
                        <div className="space-y-4">
                            {dailyVolume.map((day) => (
                                <div
                                    key={day.date}
                                    className="flex items-center justify-between border-b border-[#18181b] pb-2 last:border-0"
                                >
                                    <span className="text-sm text-zinc-400">
                                        {day.date}
                                    </span>
                                    <span className="font-mono text-sm font-bold text-green-400">
                                        ₱{Number(day.total).toLocaleString()}
                                    </span>
                                </div>
                            ))}
                            {dailyVolume.length === 0 && (
                                <p className="text-sm text-zinc-500">
                                    No data available.
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="rounded-xl border border-[#18181b] bg-[#09090b] p-6">
                        <h2 className="mb-4 text-lg font-semibold text-white">
                            Top Tellers
                        </h2>
                        <div className="overflow-hidden rounded-lg border border-[#18181b]">
                            <table className="min-w-full divide-y divide-[#18181b]">
                                <thead className="bg-[#18181b]">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-zinc-400 uppercase">
                                            Teller
                                        </th>
                                        <th className="px-4 py-2 text-center text-xs font-medium text-zinc-400 uppercase">
                                            Count
                                        </th>
                                        <th className="px-4 py-2 text-right text-xs font-medium text-zinc-400 uppercase">
                                            Total
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#18181b] bg-[#09090b]">
                                    {tellerPerformance.map((teller) => (
                                        <tr key={teller.user_id}>
                                            <td className="px-4 py-3 text-sm text-white">
                                                <div className="font-medium">
                                                    {teller.user.name}
                                                </div>
                                                <div className="text-xs text-zinc-500">
                                                    {teller.user.email}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-center text-sm text-zinc-300">
                                                {teller.count}
                                            </td>
                                            <td className="px-4 py-3 text-right text-sm font-bold text-blue-400">
                                                ₱
                                                {Number(
                                                    teller.total,
                                                ).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </PrintableReport>
        </AppLayout>
    );
}
