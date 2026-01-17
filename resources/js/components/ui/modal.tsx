import { 
    Dialog, 
    DialogContent, 
    DialogDescription, 
    DialogHeader, 
    DialogTitle 
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ModalProps {
    title: string;
    description?: string;
    isOpen: boolean;
    onClose: () => void;
    children?: React.ReactNode;
    className?: string;
}

export const Modal = ({ title, description, isOpen, onClose, children, className }: ModalProps) => {
    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className={cn(
                
                "bg-[#09090b] border-[#18181b] text-white sm:max-w-lg shadow-2xl outline-none",
                className
            )}>
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-white">{title}</DialogTitle>
                    {description && <DialogDescription className="text-zinc-400">{description}</DialogDescription>}
                </DialogHeader>
                <div>{children}</div>
            </DialogContent>
        </Dialog>
    );
};