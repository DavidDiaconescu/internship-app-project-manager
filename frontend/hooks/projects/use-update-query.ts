'use client';

import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';
import { toSearchParams } from '@/lib/projects/projects-query';
import type { ProjectsQuery } from '@/types/projects';

export function useUpdateQuery(query: ProjectsQuery) {
    const { replaceSearchParams, isPending } = useReplaceSearchParams();

    function updateQuery(changes: Partial<ProjectsQuery>) {
        const next: ProjectsQuery = { ...query, page: undefined, ...changes };
        replaceSearchParams(() => toSearchParams(next), { scroll: true });
    }

    return { updateQuery, isPending };
}
