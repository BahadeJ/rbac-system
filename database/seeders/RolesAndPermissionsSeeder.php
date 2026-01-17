<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run(): void
    {

        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();


        $permissions = [

            'user.create',
            'user.view',
            'user.edit',
            'user.delete',


            'transaction.create',
            'transaction.view',
            'transaction.approve',


            'report.view',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission]);
        }


        $admin = Role::firstOrCreate(['name' => 'admin']);
        $admin->givePermissionTo(Permission::all());

        $manager = Role::firstOrCreate(['name' => 'manager']);
        $manager->givePermissionTo([
            'user.view',
            'transaction.create',
            'transaction.view',
            'transaction.approve',
            'report.view',
        ]);


        $teller = Role::firstOrCreate(['name' => 'teller']);
        $teller->givePermissionTo([
            'transaction.create',
            'transaction.view',
        ]);
    }
}
