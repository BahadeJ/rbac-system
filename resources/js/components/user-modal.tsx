import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal } from '@/components/ui/modal';

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    data: any;
    setData: (key: string, value: any) => void;
    errors: any;
    processing: boolean;
    roles: { id: number; name: string }[];
    isEditing: boolean;
}

export function UserModal({
    isOpen,
    onClose,
    onSubmit,
    data,
    setData,
    errors,
    processing,
    roles = [],
    isEditing,
}: UserModalProps) {
    const handleRoleChange = (roleId: number, isChecked: boolean) => {
        const currentRoles = Array.isArray(data.roles) ? data.roles : [];
        if (isChecked) {
            setData('roles', [...currentRoles, roleId]);
        } else {
            setData(
                'roles',
                currentRoles.filter((id: number) => id !== roleId),
            );
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={isEditing ? 'Edit User' : 'Create New User'}
            description={
                isEditing
                    ? 'Update user details and role assignment.'
                    : 'Add a new user to the system.'
            }
        >
            <form onSubmit={onSubmit} className="grid gap-6 py-2">
                <div className="grid gap-2">
                    <Label htmlFor="name" className="text-zinc-300">
                        Name
                    </Label>
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="border-[#18181b] bg-[#09090b] text-white focus-visible:ring-blue-600"
                        placeholder="John Doe"
                    />
                    {errors.name && (
                        <p className="text-xs text-red-500">{errors.name}</p>
                    )}
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="email" className="text-zinc-300">
                        Email
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="border-[#18181b] bg-[#09090b] text-white focus-visible:ring-blue-600"
                        placeholder="john@example.com"
                    />
                    {errors.email && (
                        <p className="text-xs text-red-500">{errors.email}</p>
                    )}
                </div>

                {!isEditing && (
                    <div className="grid gap-2">
                        <Label htmlFor="password" className="text-zinc-300">
                            Password
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            className="border-[#18181b] bg-[#09090b] text-white focus-visible:ring-blue-600"
                            placeholder="••••••••"
                        />
                        {errors.password && (
                            <p className="text-xs text-red-500">
                                {errors.password}
                            </p>
                        )}
                    </div>
                )}

                <div className="grid gap-3">
                    <Label className="text-zinc-300">Assign Role</Label>
                    <div className="grid grid-cols-2 gap-4 rounded-md border border-[#18181b] bg-black/20 p-4">
                        {roles.map((role) => {
                            const isChecked = data.roles.includes(role.id);

                            return (
                                <div
                                    key={role.id}
                                    className="flex flex-row items-start space-x-3"
                                >
                                    <Checkbox
                                        id={`role-${role.id}`}
                                        checked={isChecked}
                                        onCheckedChange={(checked) =>
                                            handleRoleChange(
                                                role.id,
                                                checked as boolean,
                                            )
                                        }
                                        className="rounded-full data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600"
                                    />
                                    <Label
                                        htmlFor={`role-${role.id}`}
                                        className="cursor-pointer text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                                    >
                                        {role.name}
                                    </Label>
                                </div>
                            );
                        })}
                    </div>
                    {errors.roles && (
                        <p className="text-xs text-red-500">{errors.roles}</p>
                    )}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="border-[#18181b] text-white hover:bg-[#18181b]"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-600 text-white hover:bg-blue-700"
                    >
                        {processing
                            ? 'Saving...'
                            : isEditing
                              ? 'Update User'
                              : 'Create User'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
