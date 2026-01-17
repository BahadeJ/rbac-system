import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Modal } from '@/components/ui/modal';

interface RoleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    data: { name: string; permissions: number[] };
    setData: (key: string, value: any) => void;
    errors: any;
    processing: boolean;
    allPermissions: any[];
    isEditing: boolean; 
}

export function RoleModal({
    isOpen,
    onClose,
    onSubmit,
    data,
    setData,
    errors,
    processing,
    allPermissions,
    isEditing
}: RoleModalProps) {
    
    const handleCheckboxChange = (id: number) => {
        const current = data.permissions;
        setData('permissions', current.includes(id) 
            ? current.filter(pId => pId !== id) 
            : [...current, id]
        );
    };

  
    const title = isEditing ? "Edit Group" : "Create New Group";
    const description = isEditing 
        ? "Update the group name and modify its assigned permissions." 
        : "Assign a name and select permissions for this group.";
    const submitLabel = processing 
        ? "Saving..." 
        : (isEditing ? "Update Group" : "Create Group");

    return (
        <Modal
            title={title}
            description={description}
            isOpen={isOpen}
            onClose={onClose}
        >
            <form onSubmit={onSubmit} className="grid gap-6 py-2">
            
                <div className="grid gap-2">
                    <Label htmlFor="role-name" className="text-zinc-300">
                        Group Name
                    </Label>
                    <Input
                        id="role-name"
                        type="text"
                        placeholder="e.g. Manager"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        autoFocus
                        className="bg-[#09090b] border-[#18181b] focus-visible:ring-blue-600 text-white"
                    />
                    {errors.name && (
                        <p className="text-xs font-medium text-red-500">{errors.name}</p>
                    )}
                </div>

              
                <div className="grid gap-3">
                    <Label className="text-zinc-300">Permissions</Label>
                    <div className="grid grid-cols-2 gap-4 max-h-52 overflow-y-auto rounded-md border border-[#18181b] bg-black/20 p-4">
                        {allPermissions.map((perm) => (
                            <div key={perm.id} className="flex flex-row items-start space-x-3">
                                <Checkbox
                                    id={`perm-${perm.id}`}
                                    checked={data.permissions.includes(perm.id)}
                                    onCheckedChange={() => handleCheckboxChange(perm.id)}
                                />
                                <Label
                                    htmlFor={`perm-${perm.id}`}
                                    className="text-sm font-medium text-zinc-400 hover:text-white cursor-pointer transition-colors"
                                >
                                    {perm.name}
                                </Label>
                            </div>
                        ))}
                    </div>
                </div>

              
                <div className="flex justify-end gap-3 pt-2">
                    <Button 
                        type="button" 
                        variant="outline" 
                        onClick={onClose}
                        className="border-[#18181b] hover:bg-[#18181b] text-white cursor-pointer"
                    >
                        Cancel
                    </Button>
                    <Button 
                        type="submit" 
                        disabled={processing} 
                        className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer px-6"
                    >
                        {submitLabel}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}