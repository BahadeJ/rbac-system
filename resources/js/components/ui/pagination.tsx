import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    links: PaginationLink[];
}

export function Pagination({ links }: PaginationProps) {
    // Don't render if there's only 1 page (usually just "Previous" and "Next" without URLs)
    if (links.length <= 3) return null;

    return (
        <div className="flex flex-wrap justify-center gap-1">
            {links.map((link, key) => {
                // Parse label to replace HTML entities (like &laquo;) or icons
                let label = link.label;
                if (label.includes('&laquo;')) label = 'Prev';
                if (label.includes('&raquo;')) label = 'Next';

                return (
                    <Link
                        key={key}
                        href={link.url || '#'}
                        className={`
                            relative inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors
                            ${
                                link.active
                                    ? 'z-10 border-blue-600 bg-blue-600 text-white' // Active Page
                                    : 'border-[#18181b] bg-[#09090b] text-zinc-400 hover:bg-[#18181b] hover:text-white' // Inactive Page
                            }
                            ${!link.url ? 'pointer-events-none opacity-50' : ''} // Disabled state
                        `}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                );
            })}
        </div>
    );
}