import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/common/button';
import { getPageCount, getPageRange, type PageInfo } from '@/lib/common/pagination';

type PagerProps = PageInfo & {
    label: string;
    isPending: boolean;
    onPageChange: (page: number) => void;
};

export function Pager({ page, limit, total, label, isPending, onPageChange }: PagerProps) {
    const pageCount = getPageCount(total, limit);
    if (pageCount <= 1) return null;

    const { from, to } = getPageRange({ page, limit, total });

    return (
        <nav
            aria-label={label}
            aria-busy={isPending}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-zinc-600"
        >
            <p>
                Showing{' '}
                <span className="font-medium text-zinc-900">
                    {from}–{to}
                </span>{' '}
                of <span className="font-medium text-zinc-900">{total}</span>
            </p>

            <div className="flex items-center gap-2">
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onPageChange(page - 1)}
                    disabled={page <= 1 || isPending}
                >
                    <ChevronLeft size={14} aria-hidden="true" />
                    Previous
                </Button>
                <span aria-current="page" className="px-1 text-xs text-zinc-500">
                    Page {page} of {pageCount}
                </span>
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onPageChange(page + 1)}
                    disabled={page >= pageCount || isPending}
                >
                    Next
                    <ChevronRight size={14} aria-hidden="true" />
                </Button>
            </div>
        </nav>
    );
}
