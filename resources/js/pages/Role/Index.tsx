import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { RoleModal } from '@/components/ui/role-modal';
import AppLayout from '@/layouts/app-layout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface Role {
    id: number;
    name: string;
    users_count: number;
    permissions?: Permission[];
}
interface Permission {
    id: number;
    name: string;
}
interface Props {
    roles: Role[];
    permissions: Permission[];
}

export default function Index({ roles, permissions: allPermissions }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);

    const { auth } = usePage().props as any;
    const userPermissions = auth.permissions || [];

    const {
        data,
        setData,
        post,
        patch,
        delete: destroy,
        processing,
        errors,
        reset,
    } = useForm({
        name: '',
        permissions: [] as number[],
    });

    const openCreateModal = () => {
        setSelectedRole(null);
        reset();
        setIsModalOpen(true);
    };

    const handleEdit = (role: Role) => {
        setSelectedRole(role);

        const permissionIds = role.permissions
            ? role.permissions.map((p) => p.id)
            : [];

        setData({
            name: role.name,
            permissions: permissionIds,
        });

        setIsModalOpen(true);
    };

    const confirmDelete = (role: Role) => {
        setSelectedRole(role);
        setIsDeleteModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsDeleteModalOpen(false);
        setSelectedRole(null);
        reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedRole) {
            patch(route('roles.update', selectedRole.id), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route('roles.store'), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = () => {
        if (!selectedRole) return;
        destroy(route('roles.destroy', selectedRole.id), {
            onSuccess: () => closeModal(),
        });
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'User Groups', href: '/roles' }]}>
            <Head title="User Groups" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="mx-auto w-full max-w-4xl rounded-xl border border-sidebar-border/70 bg-white p-6 dark:border-sidebar-border dark:bg-sidebar-accent/10">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">User Groups</h1>
                            <p className="text-sm text-gray-500">
                                Manage roles and permissions.
                            </p>
                        </div>
                        {userPermissions.includes('user.create') && (
                            <Button
                                onClick={openCreateModal}
                                className="cursor-pointer bg-blue-600 text-white hover:bg-blue-700"
                            >
                                + Create Group
                            </Button>
                        )}
                    </div>

                    <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-800">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Group Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Members
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-transparent">
                                {roles.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={3}
                                            className="px-6 py-8 text-center text-gray-500"
                                        >
                                            No groups found.
                                        </td>
                                    </tr>
                                ) : (
                                    roles.map((role) => (
                                        <tr key={role.id}>
                                            <td className="px-6 py-4 font-bold text-gray-900 dark:text-gray-100">
                                                {role.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                                    {role.users_count} Users
                                                </span>
                                            </td>
                                            <td className="space-x-2 px-6 py-4 text-right text-sm">
                                                {userPermissions.includes(
                                                    'user.edit',
                                                ) && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleEdit(role)
                                                        }
                                                        className="text-blue-600 hover:text-blue-900"
                                                    >
                                                        Edit
                                                    </Button>
                                                )}
                                                {userPermissions.includes(
                                                    'user.delete',
                                                ) && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            confirmDelete(role)
                                                        }
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        Delete
                                                    </Button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <RoleModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                allPermissions={allPermissions}
                isEditing={!!selectedRole}
            />

            <Modal
                isOpen={isDeleteModalOpen}
                onClose={closeModal}
                title="Delete User Group"
                description={`Are you sure you want to delete "${selectedRole?.name}"? This action cannot be undone and may affect users assigned to this group.`}
            >
                <div className="flex justify-end gap-3 pt-4">
                    <Button
                        variant="outline"
                        onClick={closeModal}
                        className="border-[#18181b] text-white"
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={processing}
                        className="bg-red-600 hover:bg-red-700"
                    >
                        {processing ? 'Deleting...' : 'Delete Group'}
                    </Button>
                </div>
            </Modal>
        </AppLayout>
    );
}
