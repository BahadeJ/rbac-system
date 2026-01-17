<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\UserController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\AuditLogController;



Route::get('/', function () {
    return redirect()->route('login');
})->name('home'); // 👈 Add ->name('home') back here

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::group(['middleware' => ['can:user.view']], function () {
        Route::get('users', [UserController::class, 'index'])->name('users.index');
    });

    Route::group(['middleware' => ['can:user.create']], function () {
        Route::get('users/create', [UserController::class, 'create'])->name('users.create');
        Route::post('users', [UserController::class, 'store'])->name('users.store');
        Route::put('users/{user}', [UserController::class, 'update'])->name('users.update');
        Route::delete('users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
    });

    Route::group(['middleware' => ['can:user.create']], function () {
        Route::resource('roles', RoleController::class);
    });

    Route::group(['middleware' => ['can:transaction.view']], function () {
        Route::resource('transactions', TransactionController::class);
    });

    Route::group(['middleware' => ['can:report.view']], function () {
        Route::resource('reports', ReportController::class);
    });

    Route::group(['middleware' => ['can:user.view']], function () {
        Route::get('/audit-logs', [AuditLogController::class, 'index'])->name('audit.index');
    });
});

require __DIR__ . '/settings.php';
