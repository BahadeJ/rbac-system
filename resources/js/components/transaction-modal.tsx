import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal } from '@/components/ui/modal';

interface TransactionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    data: any;
    setData: (key: string, value: any) => void;
    errors: any;
    processing: boolean;
}

export function TransactionModal({
    isOpen,
    onClose,
    onSubmit,
    data,
    setData,
    errors,
    processing,
}: TransactionModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="New Transaction"
            description="Process a deposit or withdrawal for a customer."
        >
            <form onSubmit={onSubmit} className="grid gap-6 py-2">
                <div className="grid gap-2">
                    <Label className="text-zinc-300">Transaction Type</Label>
                    <div className="flex gap-4">
                        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
                            <input
                                type="radio"
                                name="type"
                                value="deposit"
                                checked={data.type === 'deposit'}
                                onChange={(e) =>
                                    setData('type', e.target.value)
                                }
                                className="accent-blue-600"
                            />
                            Deposit
                        </label>
                        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
                            <input
                                type="radio"
                                name="type"
                                value="withdrawal"
                                checked={data.type === 'withdrawal'}
                                onChange={(e) =>
                                    setData('type', e.target.value)
                                }
                                className="accent-blue-600"
                            />
                            Withdrawal
                        </label>
                    </div>
                    {errors.type && (
                        <p className="text-xs text-red-500">{errors.type}</p>
                    )}
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="amount" className="text-zinc-300">
                        Amount
                    </Label>
                    <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        value={data.amount}
                        onChange={(e) => setData('amount', e.target.value)}
                        className="border-[#18181b] bg-[#09090b] text-white focus-visible:ring-blue-600"
                        min="1"
                        step="0.01"
                    />
                    {errors.amount && (
                        <p className="text-xs text-red-500">{errors.amount}</p>
                    )}
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="account" className="text-zinc-300">
                        Account Number
                    </Label>
                    <Input
                        id="account"
                        type="text"
                        placeholder="ACCT-XXXXX"
                        value={data.account_number}
                        onChange={(e) =>
                            setData('account_number', e.target.value)
                        }
                        className="border-[#18181b] bg-[#09090b] text-white focus-visible:ring-blue-600"
                    />
                    {errors.account_number && (
                        <p className="text-xs text-red-500">
                            {errors.account_number}
                        </p>
                    )}
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="notes" className="text-zinc-300">
                        Notes (Optional)
                    </Label>
                    <textarea
                        id="notes"
                        className="flex min-h-20 w-full rounded-md border border-[#18181b] bg-[#09090b] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Add any details..."
                        value={data.notes}
                        onChange={(e) => setData('notes', e.target.value)}
                    />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="border-[#18181b] text-white hover:bg-[#18181b]"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-600 text-white hover:bg-blue-700"
                    >
                        {processing ? 'Processing...' : 'Submit Transaction'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
