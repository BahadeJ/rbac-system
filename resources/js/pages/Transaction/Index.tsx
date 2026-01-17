import { TransactionModal } from '@/components/transaction-modal';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface Transaction {
    id: number;
    reference_code: string;
    amount: string;
    type: 'deposit' | 'withdrawal';
    status: 'pending' | 'approved' | 'rejected';
    account_number: string;
    created_at: string;
    user: { name: string };
}

interface Props {
    transactions: Transaction[];
}

export default function Index({ transactions }: Props) {
    const { auth } = usePage().props as any;
    const userPermissions = auth.permissions || [];

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const [confirmModal, setConfirmModal] = useState<{
        isOpen: boolean;
        action: 'approved' | 'rejected' | null;
        id: number | null;
    }>({
        isOpen: false,
        action: null,
        id: null,
    });

    const { data, setData, post, processing, errors, reset, clearErrors } =
        useForm({
            amount: '',
            type: 'deposit',
            account_number: '',
            notes: '',
        });

    const openCreateModal = () => {
        reset();
        clearErrors();
        setIsCreateModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('transactions.store'), {
            onSuccess: () => {
                setIsCreateModalOpen(false);
                reset();
            },
        });
    };

    const initiateStatusUpdate = (
        id: number,
        action: 'approved' | 'rejected',
    ) => {
        setConfirmModal({
            isOpen: true,
            action: action,
            id: id,
        });
    };

    const executeStatusUpdate = () => {
        if (!confirmModal.id || !confirmModal.action) return;

        router.put(
            route('transactions.update', confirmModal.id),
            { status: confirmModal.action },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setConfirmModal({ isOpen: false, action: null, id: null });
                },
            },
        );
    };

    return (
        <AppLayout
            breadcrumbs={[{ title: 'Transactions', href: '/transactions' }]}
        >
            <Head title="Transactions" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="mx-auto w-full max-w-6xl rounded-xl border border-[#18181b] bg-[#09090b] p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-white">
                                Transactions
                            </h1>
                            <p className="text-sm text-zinc-400">
                                View and manage daily transactions.
                            </p>
                        </div>

                        {userPermissions.includes('transaction.create') && (
                            <Button
                                onClick={openCreateModal}
                                className="cursor-pointer bg-blue-600 text-white hover:bg-blue-700"
                            >
                                + New Transaction
                            </Button>
                        )}
                    </div>

                    <div className="overflow-hidden rounded-lg border border-[#18181b]">
                        <table className="min-w-full divide-y divide-[#18181b]">
                            <thead className="bg-[#18181b]">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Reference
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Teller
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Type
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Amount
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Status
                                    </th>
                                    {userPermissions.includes(
                                        'transaction.approve',
                                    ) && (
                                        <th className="px-6 py-3 text-right text-xs font-medium text-zinc-400 uppercase">
                                            Actions
                                        </th>
                                    )}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#18181b] bg-[#09090b]">
                                {transactions.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-6 py-8 text-center text-zinc-500"
                                        >
                                            No transactions found.
                                        </td>
                                    </tr>
                                ) : (
                                    transactions.map((trx) => (
                                        <tr
                                            key={trx.id}
                                            className="transition-colors hover:bg-[#18181b]/50"
                                        >
                                            <td className="px-6 py-4 font-mono text-sm text-zinc-300">
                                                {trx.reference_code}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-zinc-300">
                                                {trx.user.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${trx.type === 'deposit' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}
                                                >
                                                    {trx.type.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold text-white">
                                                ₱
                                                {Number(
                                                    trx.amount,
                                                ).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                                                        trx.status ===
                                                        'approved'
                                                            ? 'bg-blue-900/30 text-blue-400'
                                                            : trx.status ===
                                                                'rejected'
                                                              ? 'bg-red-900/30 text-red-400'
                                                              : 'bg-yellow-900/30 text-yellow-400'
                                                    }`}
                                                >
                                                    {trx.status.toUpperCase()}
                                                </span>
                                            </td>

                                            {userPermissions.includes(
                                                'transaction.approve',
                                            ) && (
                                                <td className="space-x-2 px-6 py-4 text-right text-sm">
                                                    {trx.status ===
                                                    'pending' ? (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                onClick={() =>
                                                                    initiateStatusUpdate(
                                                                        trx.id,
                                                                        'approved',
                                                                    )
                                                                }
                                                                className="h-7 bg-green-600 text-xs text-white hover:bg-green-700"
                                                            >
                                                                Approve
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="destructive"
                                                                onClick={() =>
                                                                    initiateStatusUpdate(
                                                                        trx.id,
                                                                        'rejected',
                                                                    )
                                                                }
                                                                className="h-7 text-xs"
                                                            >
                                                                Reject
                                                            </Button>
                                                        </>
                                                    ) : (
                                                        <span className="text-xs text-zinc-600 italic">
                                                            Processed
                                                        </span>
                                                    )}
                                                </td>
                                            )}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <TransactionModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSubmit={handleSubmit}
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
            />

            <Modal
                isOpen={confirmModal.isOpen}
                onClose={() =>
                    setConfirmModal({ ...confirmModal, isOpen: false })
                }
                title={
                    confirmModal.action === 'approved'
                        ? 'Approve Transaction'
                        : 'Reject Transaction'
                }
                description={`Are you sure you want to mark this transaction as ${confirmModal.action}? This action cannot be undone.`}
            >
                <div className="flex justify-end gap-3 pt-4">
                    <Button
                        variant="outline"
                        onClick={() =>
                            setConfirmModal({ ...confirmModal, isOpen: false })
                        }
                        className="border-[#18181b] text-white hover:bg-[#18181b]"
                    >
                        Cancel
                    </Button>
                    <Button
                        variant={
                            confirmModal.action === 'rejected'
                                ? 'destructive'
                                : 'default'
                        }
                        onClick={executeStatusUpdate}
                        className={
                            confirmModal.action === 'approved'
                                ? 'bg-green-600 text-white hover:bg-green-700'
                                : ''
                        }
                    >
                        Confirm{' '}
                        {confirmModal.action === 'approved'
                            ? 'Approval'
                            : 'Rejection'}
                    </Button>
                </div>
            </Modal>
        </AppLayout>
    );
}
