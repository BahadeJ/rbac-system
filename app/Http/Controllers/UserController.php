<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\ActivityLog;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function index()
    {
        return Inertia::render('User/Index', [
            'users' => User::with('roles')->latest()->get(),
            'roles' => Role::all(),
        ]);
    }

    public function create()
    {
        return Inertia::render('User/create-user', [
            'roles' => Role::pluck('name', 'id'),
        ]);
    }

    public function store(StoreUserRequest $request)
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        if ($request->has('roles')) {
            $user->assignRole($request->roles);
        }

        $roleName = $request->roles[0] ?? 'None';
        ActivityLog::record('Created User', "User: {$user->email} - Role: {$roleName}");

        return redirect()->back()->with('success', 'User created successfully.');
    }

    public function update(UpdateUserRequest $request, User $user)
    {
        $user->update([
            'name' => $request->name,
            'email' => $request->email,
        ]);

        if ($request->filled('password')) {
            $user->update([
                'password' => Hash::make($request->password),
            ]);
        }

        if ($request->has('roles')) {
            $user->syncRoles($request->roles);
        }


        ActivityLog::record('Updated User', "User: {$user->email}");

        return redirect()->back()->with('success', 'User updated successfully.');
    }

    public function destroy(User $user)
    {

        if (Auth::id() === $user->id) {
            return redirect()->back()->withErrors(['error' => 'You cannot delete your own account.']);
        }

        $userEmail = $user->email;
        $user->delete();


        ActivityLog::record('Deleted User', "User: {$userEmail}");

        return redirect()->back()->with('success', 'User deleted successfully.');
    }
}
