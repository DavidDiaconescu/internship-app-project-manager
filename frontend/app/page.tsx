import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { ProjectsView } from '@/components/projects/projects-view';
import { fallbackOnStatus } from '@/lib/common/api';
import { getCurrentUser } from '@/lib/auth/auth.service';
import { HOME_PATH, LOGOUT_PATH } from '@/lib/common/routes';
import { getPageCount, type PageInfo } from '@/lib/common/pagination';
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
    parseTasksPage,
    PAGE_PARAM,
    TASKS_PAGE_PARAM,
} from '@/lib/projects/projects-query';
import { toUrlSearchParams, type RawSearchParams } from '@/lib/common/search-params';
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
    taskPageInfo: { page: 1, limit: 0, total: 0 },
    labels: [],
    members: [],
    candidates: [],
    selectedLabelIds: [],
    comments: [],
};

async function fetchExpandedProject(
    projectId: number,
    labelIds: number[],
    tasksPage: number | undefined,
): Promise<ExpandedProject> {
    const [tasks, labels, members, comments] = await Promise.all([
        listTasks(projectId, labelIds, tasksPage),
        listLabels(projectId),
        listMembers(projectId),
        listComments(projectId),
    ]);
    return {
        expandedProjectId: projectId,
        data: {
            tasks: tasks.items,
            taskPageInfo: { page: tasks.page, limit: tasks.limit, total: tasks.total },
            labels,
            members,
            candidates: [],
            selectedLabelIds: labelIds,
            comments,
        },
    };
}

async function loadExpandedProject(
    projectId: number | undefined,
    labelIds: number[],
    tasksPage: number | undefined,
): Promise<ExpandedProject> {
    if (projectId === undefined) return { data: EMPTY_EXPANDED_PROJECT };
    return fallbackOnStatus(fetchExpandedProject(projectId, labelIds, tasksPage), HTTP_STATUS.NOT_FOUND, {
        data: EMPTY_EXPANDED_PROJECT,
    });
}

async function loadCandidates(project: Project | undefined, isMembersOpen: boolean): Promise<UserSummary[]> {
    if (!project || !isMembersOpen || !getProjectPermissions(project).isProjectManageAllowed) return [];
    return listCandidates(project.projectId);
}

function redirectPastLastPage(raw: RawSearchParams, paramName: string, { page, limit, total }: PageInfo): void {
    const lastPage = getPageCount(total, limit);
    if (page <= lastPage) return;

    const params = toUrlSearchParams(raw);
    if (lastPage <= 1) {
        params.delete(paramName);
    } else {
        params.set(paramName, String(lastPage));
    }
    const queryString = params.toString();
    redirect(queryString ? `${HOME_PATH}?${queryString}` : HOME_PATH);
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
        loadExpandedProject(parseExpandedProjectId(raw), parseLabelIds(raw), parseTasksPage(raw)),
    ]);
    redirectPastLastPage(raw, PAGE_PARAM, data);
    if (expanded.expandedProjectId !== undefined) {
        redirectPastLastPage(raw, TASKS_PAGE_PARAM, expanded.data.taskPageInfo);
    }

    const expandedProject = data.items.find((project) => project.projectId === expanded.expandedProjectId);
    const candidates = await loadCandidates(expandedProject, parseIsMembersOpen(raw));

    return (
        <ProjectsView
            user={user}
            projects={data.items}
            pageInfo={{ page: data.page, limit: data.limit, total: data.total }}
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
