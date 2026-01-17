<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
     
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

     
        $customPermissionMap = [
            'transaction' => [
                'update' => 'revert', 
            ],
            'customer' => [
                'delete' => 'freeze', 
            ],
            'system' => [
                'delete' => 'archive', 
            ]
        ];

        $rolesData = [
            'teller' => [
                ['resource' => 'transaction', 'create' => true,  'read' => true,  'update' => false, 'delete' => false],
                ['resource' => 'customer',    'create' => false, 'read' => true,  'update' => false, 'delete' => false],
                ['resource' => 'system',      'create' => false, 'read' => false, 'update' => false, 'delete' => false],
                ['resource' => 'staff',       'create' => false, 'read' => false, 'update' => false, 'delete' => false],
            ],
            'manager' => [
                ['resource' => 'transaction', 'create' => false, 'read' => true,  'update' => true,  'delete' => false],
                ['resource' => 'customer',    'create' => true,  'read' => true,  'update' => true,  'delete' => true],
                ['resource' => 'system',      'create' => false, 'read' => false, 'update' => false, 'delete' => false],
                ['resource' => 'staff',       'create' => false, 'read' => false, 'update' => false, 'delete' => false],
            ],
            'admin' => [
                ['resource' => 'transaction', 'create' => false, 'read' => true,  'update' => false, 'delete' => false],
                ['resource' => 'customer',    'create' => false, 'read' => true,  'update' => false, 'delete' => false],
                ['resource' => 'system',      'create' => false, 'read' => true,  'update' => false, 'delete' => true],
                ['resource' => 'staff',       'create' => true,  'read' => true,  'update' => true,  'delete' => true],
            ],
        ];


        foreach ($rolesData as $roleName => $matrix) {
            
    
            $role = Role::firstOrCreate(['name' => $roleName]);

            foreach ($matrix as $row) {
                $resource = $row['resource'];

            
                foreach (['create', 'read', 'update', 'delete'] as $action) {
                    
                 
                    if (isset($row[$action]) && $row[$action] === true) {
                        
                       
                        $suffix = $customPermissionMap[$resource][$action] ?? $action;
                        
                        $permissionName = "{$resource}.{$suffix}";

                       
                        $permission = Permission::firstOrCreate(['name' => $permissionName]);
                        $role->givePermissionTo($permission);
                    }
                }
            }
        }
    }
}