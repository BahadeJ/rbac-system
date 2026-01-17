<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Http\Requests\StoreTransactionRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Transaction::with('user');
        $user = $request->user();


        if (!$user->can('transaction.approve')) {
            $query->where('user_id', $user->id);
        }

        return Inertia::render('Transaction/Index', [
            'transactions' => $query->latest()->get()
        ]);
    }

    public function store(StoreTransactionRequest $request)
    {
        $user = $request->user();


        if ($request->type === 'withdrawal') {


            $totalDeposits = Transaction::where('user_id', $user->id)
                ->where('type', 'deposit')
                ->where('status', 'approved')
                ->sum('amount');


            $totalWithdrawals = Transaction::where('user_id', $user->id)
                ->where('type', 'withdrawal')
                ->whereIn('status', ['approved', 'pending'])
                ->sum('amount');

            $availableBalance = $totalDeposits - $totalWithdrawals;

            if ($request->amount > $availableBalance) {
                return back()->withErrors([
                    'amount' => 'Insufficient funds. Available balance: ' . number_format($availableBalance, 2)
                ]);
            }
        }

        $transaction = Transaction::create([
            'user_id' => $user->id,
            'reference_code' => strtoupper(Str::random(10)),
            'amount' => $request->amount,
            'type' => $request->type,
            'status' => 'pending',
            'account_number' => $request->account_number,
            'notes' => $request->notes,
        ]);


        \App\Models\ActivityLog::record('Created Transaction', "Ref: {$transaction->reference_code}");

        return redirect()->back()->with('success', 'Transaction submitted successfully!');
    }

    public function update(Request $request, Transaction $transaction)
    {

        if (!$request->user()->can('transaction.approve')) {
            abort(403, 'You do not have permission to approve transactions.');
        }

        $request->validate([
            'status' => 'required|in:approved,rejected',
        ]);


        if ($transaction->status !== 'pending') {
            return back()->withErrors(['error' => 'This transaction has already been processed.']);
        }

        $transaction->update([
            'status' => $request->status
        ]);


        \App\Models\ActivityLog::record(
            ucfirst($request->status) . ' Transaction',
            "Ref: {$transaction->reference_code} - Status: {$request->status}"
        );

        return redirect()->back()->with('success', 'Transaction updated successfully.');
    }
}
