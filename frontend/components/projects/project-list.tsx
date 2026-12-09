'use client';

import { SearchX } from 'lucide-react';
import { ProjectCard } from '@/components/projects/project-card';
import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/common/button';
import { Pager } from '@/components/common/pager';
import { usePageParam } from '@/hooks/common/use-page-param';
import type { PageInfo } from '@/lib/common/pagination';
import {
    EXPANDED_PARAM,
    LABEL_IDS_PARAM,
    MEMBERS_PARAM,
    PAGE_PARAM,
    TASKS_PAGE_PARAM,
} from '@/lib/projects/projects-query';
import type { ExpandedProjectData, Project } from '@/types/projects';

const PARAMS_RESET_ON_PAGE_CHANGE = [EXPANDED_PARAM, LABEL_IDS_PARAM, MEMBERS_PARAM, TASKS_PAGE_PARAM];

type ProjectListProps = {
    projects: Project[];
    pageInfo: PageInfo;
    isFiltering: boolean;
    onClearFilters: () => void;
    expandedProjectId?: number;
    expanded: ExpandedProjectData;
    onToggleExpanded: (projectId: number) => void;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
    onCreate: () => void;
};

export function ProjectList({
    projects,
    pageInfo,
    isFiltering,
    onClearFilters,
    expandedProjectId,
    expanded,
    onToggleExpanded,
    onEdit,
    onDelete,
    onCreate,
}: ProjectListProps) {
    const pager = usePageParam(PAGE_PARAM, { resetParams: PARAMS_RESET_ON_PAGE_CHANGE, scroll: true });

    if (projects.length === 0 && isFiltering) {
        return (
            <EmptyState
                title="No matching projects"
                message="No project matches your search or status filter."
                icon={<SearchX size={22} aria-hidden="true" />}
                action={
                    <Button variant="secondary" onClick={onClearFilters}>
                        Clear filters
                    </Button>
                }
            />
        );
    }

    if (projects.length === 0) {
        return (
            <EmptyState
                title="Start your first project"
                message="Projects keep your work organized in one place."
                action={<Button onClick={onCreate}>New project</Button>}
            />
        );
    }

    return (
        <>
            <ul
                className={`flex flex-col gap-3 transition-opacity ${pager.isPending ? 'opacity-60' : ''}`}
                aria-label="Projects"
                aria-busy={pager.isPending}
            >
                {projects.map((project) => {
                    const isExpanded = project.projectId === expandedProjectId;

                    return (
                        <li key={project.projectId}>
                            <ProjectCard
                                project={project}
                                isExpanded={isExpanded}
                                expanded={isExpanded ? expanded : null}
                                onToggleExpanded={onToggleExpanded}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        </li>
                    );
                })}
            </ul>

            <Pager {...pageInfo} label="Project pages" isPending={pager.isPending} onPageChange={pager.setPage} />
        </>
    );
}
