import { Suspense } from 'react';
import { ProjectsView } from '@/components/projects/projects-view';
import { ApiError } from '@/lib/common/api';
import { listLabels } from '@/lib/labels/labels.service';
import { listProjects } from '@/lib/projects/projects.service';
import {
    parseExpandedProjectId,
    parseLabelIds,
    parseProjectsQuery,
    type RawSearchParams,
} from '@/lib/projects/projects-query';
import { listTasks } from '@/lib/tasks/tasks.service';
import type { ExpandedProjectData } from '@/types/projects';

type PageProps = {
    searchParams: Promise<RawSearchParams>;
};

type ExpandedProject = {
    expandedProjectId?: number;
    data: ExpandedProjectData;
};

const EMPTY_EXPANDED_PROJECT: ExpandedProjectData = { tasks: [], totalTasks: 0, labels: [], selectedLabelIds: [] };

async function loadExpandedProject(projectId: number | undefined, labelIds: number[]): Promise<ExpandedProject> {
    if (projectId === undefined) return { data: EMPTY_EXPANDED_PROJECT };

    try {
        const [tasks, labels] = await Promise.all([listTasks(projectId, labelIds), listLabels(projectId)]);
        return {
            expandedProjectId: projectId,
            data: { tasks: tasks.items, totalTasks: tasks.total, labels, selectedLabelIds: labelIds },
        };
    } catch (e) {
        if (e instanceof ApiError && e.status === 404) return { data: EMPTY_EXPANDED_PROJECT };
        throw e;
    }
}

// must stay inside <Suspense>
async function ProjectsSection({ searchParams }: PageProps) {
    const raw = await searchParams;
    const query = parseProjectsQuery(raw);

    const [data, expanded] = await Promise.all([
        listProjects(query),
        loadExpandedProject(parseExpandedProjectId(raw), parseLabelIds(raw)),
    ]);

    return (
        <ProjectsView
            projects={data.items}
            query={query}
            expandedProjectId={expanded.expandedProjectId}
            expanded={expanded.data}
        />
    );
}

export default function Page({ searchParams }: PageProps) {
    return (
        <Suspense
            fallback={
                <main className="mx-auto w-full max-w-2xl px-4 py-8 text-sm text-zinc-600 sm:px-6">
                    Loading projects…
                </main>
            }
        >
            <ProjectsSection searchParams={searchParams} />
        </Suspense>
    );
}
