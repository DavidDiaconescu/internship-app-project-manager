'use client';

import { SearchInput } from '@/components/common/search-input';
import { SortSelect } from '@/components/projects/sort-select';
import { StatusFilter } from '@/components/projects/status-filter';
import { useUpdateQuery } from '@/hooks/projects/use-update-query';
import type { ProjectsQuery } from '@/types/projects';

type ProjectToolbarProps = {
    query: ProjectsQuery;
};

export function ProjectToolbar({ query }: ProjectToolbarProps) {
    const { updateQuery, isPending } = useUpdateQuery(query);

    return (
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchInput
                value={query.search ?? ''}
                label="Search projects"
                onSearch={(search) => updateQuery({ search: search || undefined })}
            />
            <StatusFilter value={query.status} onChange={(status) => updateQuery({ status })} />
            <SortSelect
                sortBy={query.sortBy}
                sortOrder={query.sortOrder}
                onChange={(sortBy, sortOrder) => updateQuery({ sortBy, sortOrder })}
            />
            {isPending && (
                <span className="text-xs text-zinc-500" role="status">
                    Updating…
                </span>
            )}
        </div>
    );
}
