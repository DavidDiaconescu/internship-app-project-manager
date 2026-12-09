import type { Paginated } from '@/types/common';

export type PageInfo = Pick<Paginated<unknown>, 'page' | 'limit' | 'total'>;

export function getPageCount(total: number, limit: number): number {
    if (limit <= 0) return 1;
    return Math.max(1, Math.ceil(total / limit));
}

export function getPageRange({ page, limit, total }: PageInfo): { from: number; to: number } {
    if (total === 0) return { from: 0, to: 0 };
    return { from: (page - 1) * limit + 1, to: Math.min(page * limit, total) };
}
