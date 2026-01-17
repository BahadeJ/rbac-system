<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function index()
    {

        $dailyVolume = Transaction::selectRaw('DATE(created_at) as date, SUM(amount) as total')
            ->where('status', 'approved')
            ->groupBy('date')
            ->orderBy('date', 'desc')
            ->take(7)
            ->get();


        $tellerPerformance = Transaction::with('user')
            ->selectRaw('user_id, COUNT(*) as count, SUM(amount) as total')
            ->where('status', 'approved')
            ->groupBy('user_id')
            ->orderByDesc('total')
            ->get();

        return Inertia::render('Report/Index', [
            'dailyVolume' => $dailyVolume,
            'tellerPerformance' => $tellerPerformance
        ]);
    }
}
