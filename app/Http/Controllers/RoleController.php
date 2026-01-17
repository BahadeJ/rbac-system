<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreRoleRequest;
use App\Http\Requests\UpdateRoleRequest;
use App\Models\ActivityLog;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleController extends Controller
{
    public function index()
    {
        return Inertia::render('Role/Index', [
            // Eager load permissions and user count for performance
            'roles' => Role::with('permissions')->withCount('users')->latest()->get(),
            'permissions' => Permission::all(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Role/Create', [
            'permissions' => Permission::all()
        ]);
    }


    public function store(StoreRoleRequest $request)
    {

        $role = Role::create(['name' => $request->name]);


        if ($request->has('permissions')) {
            $role->syncPermissions($request->permissions);
        }


        ActivityLog::record('Created Role', "Role: {$role->name}");

        return redirect()->route('roles.index')->with('success', 'Role created successfully.');
    }


    public function update(UpdateRoleRequest $request, Role $role)
    {

        $role->update(['name' => $request->name]);


        if ($request->has('permissions')) {
            $role->syncPermissions($request->permissions);
        }


        ActivityLog::record('Updated Role', "Role: {$role->name} - Permissions Updated");

        return redirect()->back()->with('success', 'Role updated successfully.');
    }

    public function destroy(Role $role)
    {

        if (in_array($role->name, ['admin', 'super-admin'])) {
            return back()->withErrors(['error' => 'Cannot delete system roles.']);
        }

        $roleName = $role->name;
        $role->delete();


        ActivityLog::record('Deleted Role', "Role: {$roleName}");

        return back()->with('success', 'Role deleted successfully.');
    }
}
