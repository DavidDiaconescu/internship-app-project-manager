import { Suspense } from 'react';
import { ProjectsView } from '@/components/projects/projects-view';
import { ApiError } from '@/lib/common/api';
import { listProjects } from '@/lib/projects/projects.service';
import { parseExpandedProjectId, parseProjectsQuery, type RawSearchParams } from '@/lib/projects/projects-query';
import { listTasks } from '@/lib/tasks/tasks.service';
import type { Task } from '@/types/tasks';

type PageProps = {
    searchParams: Promise<RawSearchParams>;
};

type ExpandedProject = {
    expandedProjectId?: number;
    tasks: Task[];
    totalTasks: number;
};

async function loadExpandedProject(projectId: number | undefined): Promise<ExpandedProject> {
    if (projectId === undefined) return { tasks: [], totalTasks: 0 };

    try {
        const data = await listTasks(projectId);
        return { expandedProjectId: projectId, tasks: data.items, totalTasks: data.total };
    } catch (e) {
        if (e instanceof ApiError && e.status === 404) return { tasks: [], totalTasks: 0 };
        throw e;
    }
}

// must stay inside <Suspense>
async function ProjectsSection({ searchParams }: PageProps) {
    const raw = await searchParams;
    const query = parseProjectsQuery(raw);

    const [data, expanded] = await Promise.all([listProjects(query), loadExpandedProject(parseExpandedProjectId(raw))]);

    return (
        <ProjectsView
            projects={data.items}
            query={query}
            expandedProjectId={expanded.expandedProjectId}
            tasks={expanded.tasks}
            totalTasks={expanded.totalTasks}
        />
    );
}

export default function Page({ searchParams }: PageProps) {
    return (
        <Suspense
            fallback={
                <main className="mx-auto max-w-5xl px-4 py-8 text-sm text-zinc-600 sm:px-6">Loading projects…</main>
            }
        >
            <ProjectsSection searchParams={searchParams} />
        </Suspense>
    );
}
