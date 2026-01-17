<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use Inertia\Inertia;

class AuditLogController extends Controller
{
    public function index()
    {
        return Inertia::render('Audit/Index', [
            'logs' => ActivityLog::with('user')
                ->latest()
                ->paginate(10),
        ]);
    }
}
