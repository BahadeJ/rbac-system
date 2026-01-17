<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {

        $user = $request->user();


        $roleName = ucfirst($user->getRoleNames()->first() ?? 'User');

        $stats = [
            'role' => $roleName,
        ];


        if ($user->can('transaction.approve')) {
            $stats = array_merge($stats, [
                'view_type' => 'system',
                'pending_count' => Transaction::where('status', 'pending')->count(),
                'total_users'   => User::count(),
                'today_volume'  => Transaction::where('status', 'approved')
                    ->whereDate('created_at', now()->today())
                    ->sum('amount'),
            ]);
        } else {

            $stats = array_merge($stats, [
                'view_type' => 'personal',
                'my_pending'    => Transaction::where('user_id', $user->id)
                    ->where('status', 'pending')->count(),
                'my_approved'   => Transaction::where('user_id', $user->id)
                    ->where('status', 'approved')->count(),
                'my_rejected'   => Transaction::where('user_id', $user->id)
                    ->where('status', 'rejected')->count(),
            ]);
        }

        return Inertia::render('dashboard', [
            'stats' => $stats
        ]);
    }
}
