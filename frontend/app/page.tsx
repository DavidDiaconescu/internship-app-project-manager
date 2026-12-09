import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { ProjectsView } from '@/components/projects/projects-view';
import { fallbackOnStatus } from '@/lib/common/api';
import { loadCurrentUser } from '@/lib/auth/current-user';
import { HOME_PATH } from '@/lib/common/routes';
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
    parseTimeLogTaskId,
    PAGE_PARAM,
    TASKS_PAGE_PARAM,
} from '@/lib/projects/projects-query';
import { toUrlSearchParams, type RawSearchParams } from '@/lib/common/search-params';
import { listTasks } from '@/lib/tasks/tasks.service';
import { getActiveSession, listTaskSessions } from '@/lib/work-sessions/work-sessions.service';
import type { UserSummary } from '@/types/auth';
import type { ExpandedProjectData, Project } from '@/types/projects';
import type { TaskTimeLog } from '@/types/work-sessions';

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
    timeLog: null,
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
            timeLog: null,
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

async function loadTimeLog(projectId: number | undefined, taskId: number | undefined): Promise<TaskTimeLog | null> {
    if (projectId === undefined || taskId === undefined) return null;
    const sessions = await fallbackOnStatus(listTaskSessions(taskId), HTTP_STATUS.NOT_FOUND, null);
    return { taskId, sessions };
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

// must stay inside <Suspense>
async function ProjectsSection({ searchParams }: PageProps) {
    const raw = await searchParams;
    const query = parseProjectsQuery(raw);

    const [user, { activeSession }, data, expanded] = await Promise.all([
        loadCurrentUser(),
        getActiveSession(),
        listProjects(query),
        loadExpandedProject(parseExpandedProjectId(raw), parseLabelIds(raw), parseTasksPage(raw)),
    ]);
    redirectPastLastPage(raw, PAGE_PARAM, data);
    if (expanded.expandedProjectId !== undefined) {
        redirectPastLastPage(raw, TASKS_PAGE_PARAM, expanded.data.taskPageInfo);
    }

    const expandedProject = data.items.find((project) => project.projectId === expanded.expandedProjectId);
    const [candidates, timeLog] = await Promise.all([
        loadCandidates(expandedProject, parseIsMembersOpen(raw)),
        loadTimeLog(expanded.expandedProjectId, parseTimeLogTaskId(raw)),
    ]);

    return (
        <ProjectsView
            user={user}
            activeSession={activeSession}
            projects={data.items}
            pageInfo={{ page: data.page, limit: data.limit, total: data.total }}
            query={query}
            expandedProjectId={expanded.expandedProjectId}
            expanded={{ ...expanded.data, candidates, timeLog }}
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
