import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { ProjectsView } from '@/components/projects/projects-view';
import { fallbackOnStatus } from '@/lib/common/api';
import { getCurrentUser } from '@/lib/auth/auth.service';
import { LOGOUT_PATH } from '@/lib/common/routes';
import { HTTP_STATUS } from '@/lib/common/http-status';
import { listLabels } from '@/lib/labels/labels.service';
import { listComments } from '@/lib/comments/comments.service';
import { listCandidates, listMembers } from '@/lib/members/members.service';
import { listProjects } from '@/lib/projects/projects.service';
import { getProjectPermissions } from '@/lib/projects/project-permissions';
import {
    parseExpandedProjectId,
    parseIsMembersOpen,
    parseLabelIds,
    parseProjectsQuery,
} from '@/lib/projects/projects-query';
import type { RawSearchParams } from '@/lib/common/search-params';
import { listTasks } from '@/lib/tasks/tasks.service';
import type { User, UserSummary } from '@/types/auth';
import type { ExpandedProjectData, Project } from '@/types/projects';

type PageProps = {
    searchParams: Promise<RawSearchParams>;
};

type ExpandedProject = {
    expandedProjectId?: number;
    data: ExpandedProjectData;
};

const EMPTY_EXPANDED_PROJECT: ExpandedProjectData = {
    tasks: [],
    totalTasks: 0,
    labels: [],
    members: [],
    candidates: [],
    selectedLabelIds: [],
    comments: [],
};

async function fetchExpandedProject(projectId: number, labelIds: number[]): Promise<ExpandedProject> {
    const [tasks, labels, members, comments] = await Promise.all([
        listTasks(projectId, labelIds),
        listLabels(projectId),
        listMembers(projectId),
        listComments(projectId),
    ]);
    return {
        expandedProjectId: projectId,
        data: {
            tasks: tasks.items,
            totalTasks: tasks.total,
            labels,
            members,
            candidates: [],
            selectedLabelIds: labelIds,
            comments,
        },
    };
}

async function loadExpandedProject(projectId: number | undefined, labelIds: number[]): Promise<ExpandedProject> {
    if (projectId === undefined) return { data: EMPTY_EXPANDED_PROJECT };
    return fallbackOnStatus(fetchExpandedProject(projectId, labelIds), HTTP_STATUS.NOT_FOUND, {
        data: EMPTY_EXPANDED_PROJECT,
    });
}

async function loadCandidates(project: Project | undefined, isMembersOpen: boolean): Promise<UserSummary[]> {
    if (!project || !isMembersOpen || !getProjectPermissions(project).isProjectManageAllowed) return [];
    return listCandidates(project.projectId);
}

async function loadCurrentUser(): Promise<User> {
    const user = await fallbackOnStatus<User | null>(getCurrentUser(), HTTP_STATUS.NOT_FOUND, null);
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
    const expandedProject = data.items.find((project) => project.projectId === expanded.expandedProjectId);
    const candidates = await loadCandidates(expandedProject, parseIsMembersOpen(raw));

    return (
        <ProjectsView
            user={user}
            projects={data.items}
            query={query}
            expandedProjectId={expanded.expandedProjectId}
            expanded={{ ...expanded.data, candidates }}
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
