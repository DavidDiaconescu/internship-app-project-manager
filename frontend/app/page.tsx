import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { ProjectsView } from '@/components/projects/projects-view';
import { ApiError } from '@/lib/common/api';
import { getCurrentUser } from '@/lib/auth/auth.service';
import { LOGOUT_PATH } from '@/lib/common/routes';
import { HTTP_STATUS } from '@/lib/common/http-status';
import { listLabels } from '@/lib/labels/labels.service';
import { listProjects } from '@/lib/projects/projects.service';
import { parseExpandedProjectId, parseLabelIds, parseProjectsQuery } from '@/lib/projects/projects-query';
import type { RawSearchParams } from '@/lib/common/search-params';
import { listTasks } from '@/lib/tasks/tasks.service';
import type { User } from '@/types/auth';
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
        if (e instanceof ApiError && e.status === HTTP_STATUS.NOT_FOUND) return { data: EMPTY_EXPANDED_PROJECT };
        throw e;
    }
}

async function loadCurrentUser(): Promise<User> {
    let user: User | null = null;
    try {
        user = await getCurrentUser();
    } catch (e) {
        if (!(e instanceof ApiError && e.status === HTTP_STATUS.NOT_FOUND)) throw e;
    }
    if (!user) redirect(LOGOUT_PATH);
    return user;
}

// must stay inside <Suspense>
async function ProjectsSection({ searchParams }: PageProps) {
    const raw = await searchParams;
    const query = parseProjectsQuery(raw);

    const [user, data, expanded] = await Promise.all([
        loadCurrentUser(),
        listProjects(query),
        loadExpandedProject(parseExpandedProjectId(raw), parseLabelIds(raw)),
    ]);

    return (
        <ProjectsView
            user={user}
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
