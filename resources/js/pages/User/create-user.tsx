import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Users',
        href: '/users',
    },
    {
        title: 'Create User',
        href: '/users/create',
    },
];

export default function CreateUser({
    roles = {},
}: {
    roles?: Record<string, string>;
}) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: '',
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post(route('users.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create User" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="mx-auto w-full max-w-lg rounded-xl border border-sidebar-border/70 bg-white p-6 dark:border-sidebar-border dark:bg-sidebar-accent/10">
                    <h1 className="mb-6 text-2xl font-bold">Create New User</h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Name
                            </label>
                            <input
                                type="text"
                                className="w-full rounded-md border border-gray-300 bg-transparent p-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                            />
                            {errors.name && (
                                <div className="mt-1 text-sm text-red-500">
                                    {errors.name}
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Email
                            </label>
                            <input
                                type="email"
                                className="w-full rounded-md border border-gray-300 bg-transparent p-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                            />
                            {errors.email && (
                                <div className="mt-1 text-sm text-red-500">
                                    {errors.email}
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Password
                            </label>
                            <input
                                type="password"
                                className="w-full rounded-md border border-gray-300 bg-transparent p-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700"
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                            />
                            {errors.password && (
                                <div className="mt-1 text-sm text-red-500">
                                    {errors.password}
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Assign Group (Role)
                            </label>
                            <select
                                className="w-full rounded-md border border-gray-300 bg-transparent p-2 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-black"
                                value={data.role}
                                onChange={(e) =>
                                    setData('role', e.target.value)
                                }
                            >
                                <option value="" className="dark:bg-gray-800">
                                    Select a Group...
                                </option>
                                {Object.entries(roles || {}).map(
                                    ([id, name]) => (
                                        <option
                                            key={id}
                                            value={name}
                                            className="dark:bg-gray-800"
                                        >
                                            {name}
                                        </option>
                                    ),
                                )}
                            </select>
                            {errors.role && (
                                <div className="mt-1 text-sm text-red-500">
                                    {errors.role}
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            Create User
                        </button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
