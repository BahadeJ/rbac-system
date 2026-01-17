import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { UserModal } from '@/components/user-modal';
import AppLayout from '@/layouts/app-layout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface Role {
    id: number;
    name: string;
}

interface User {
    id: number;
    name: string;
    email: string;
    roles: Role[];
}

interface Props {
    users: User[];
    roles: Role[];
}

export default function UserIndex({ users, roles }: Props) {
    const { auth } = usePage().props as any;
    const userPermissions = auth.permissions || [];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);

    const {
        data,
        setData,
        post,
        put,
        delete: destroy,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        name: '',
        email: '',
        password: '',
        roles: [] as number[],
    });

    const openCreateModal = () => {
        setSelectedUser(null);
        setData({ name: '', email: '', password: '', roles: [] });
        clearErrors();
        setIsModalOpen(true);
    };

    const handleEdit = (user: User) => {
        setSelectedUser(user);
        setData({
            name: user.name,
            email: user.email,
            password: '',
            roles: user.roles.map((r) => r.id),
        });
        clearErrors();
        setIsModalOpen(true);
    };

    const confirmDelete = (user: User) => {
        if (user.id === auth.user.id) {
            alert('You cannot delete your own account.');
            return;
        }
        setSelectedUser(user);
        setIsDeleteModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsDeleteModalOpen(false);
        setSelectedUser(null);
        reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedUser) {
            put(route('users.update', selectedUser.id), {
                onSuccess: () => closeModal(),
            });
        } else {
            post(route('users.store'), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const handleDelete = () => {
        if (!selectedUser) return;
        destroy(route('users.destroy', selectedUser.id), {
            onSuccess: () => closeModal(),
        });
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Users', href: '/users' }]}>
            <Head title="Users List" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="mx-auto w-full max-w-5xl rounded-xl border border-[#18181b] bg-[#09090b] p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <h1 className="text-2xl font-bold text-white">Users</h1>

                        {userPermissions.includes('user.create') && (
                            <Button
                                onClick={openCreateModal}
                                className="bg-blue-600 text-white hover:bg-blue-700"
                            >
                                + Create New User
                            </Button>
                        )}
                    </div>

                    <div className="overflow-hidden rounded-lg border border-[#18181b]">
                        <table className="min-w-full divide-y divide-[#18181b]">
                            <thead className="bg-[#18181b]">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-400 uppercase">
                                        Role
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-zinc-400 uppercase">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#18181b] bg-[#09090b]">
                                {users.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-4 text-center text-zinc-500"
                                        >
                                            No users found.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="transition-colors hover:bg-[#18181b]/50"
                                        >
                                            <td className="px-6 py-4 font-medium text-white">
                                                {user.name}
                                            </td>
                                            <td className="px-6 py-4 text-zinc-400">
                                                {user.email}
                                            </td>
                                            <td className="px-6 py-4">
                                                {user.roles.length > 0 ? (
                                                    user.roles.map((role) => (
                                                        <span
                                                            key={role.id}
                                                            className="mr-2 inline-flex items-center rounded-full bg-blue-900/30 px-2.5 py-0.5 text-xs font-medium text-blue-400"
                                                        >
                                                            {role.name}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-xs text-zinc-600">
                                                        No Role
                                                    </span>
                                                )}
                                            </td>
                                            <td className="space-x-2 px-6 py-4 text-right text-sm">
                                                {userPermissions.includes(
                                                    'user.edit',
                                                ) && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleEdit(user)
                                                        }
                                                        className="text-blue-500 hover:bg-blue-900/20 hover:text-blue-400"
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
                                                            confirmDelete(user)
                                                        }
                                                        className="text-red-500 hover:bg-red-900/20 hover:text-red-400"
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

            <UserModal
                isOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                roles={roles}
                isEditing={!!selectedUser}
            />

            <Modal
                isOpen={isDeleteModalOpen}
                onClose={closeModal}
                title="Delete User"
                description={`Are you sure you want to delete "${selectedUser?.name}"? This action cannot be undone.`}
            >
                <div className="flex justify-end gap-3 pt-4">
                    <Button
                        variant="outline"
                        onClick={closeModal}
                        className="border-[#18181b] text-white hover:bg-[#18181b]"
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={processing}
                        className="bg-red-600 text-white hover:bg-red-700"
                    >
                        {processing ? 'Deleting...' : 'Delete User'}
                    </Button>
                </div>
            </Modal>
        </AppLayout>
    );
}
