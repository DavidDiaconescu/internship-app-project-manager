'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { toSearchParams } from '@/lib/projects/projects-query';
import type { ProjectsQuery } from '@/types/projects';

export function useUpdateQuery(query: ProjectsQuery) {
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    function updateQuery(changes: Partial<ProjectsQuery>) {
        const next: ProjectsQuery = { ...query, page: undefined, ...changes };
        const queryString = toSearchParams(next).toString();

        startTransition(() => {
            router.replace(queryString ? `${pathname}?${queryString}` : pathname);
        });
    }

    return { updateQuery, isPending };
}
