import type { PageInfo } from '@/lib/common/pagination';
import type { Label } from '@/types/labels';
import type { UserSummary } from '@/types/auth';
import type { TaskTimeLog } from '@/types/work-sessions';
import type { MemberRole, ProjectMember } from '@/types/members';
import type { ProjectComment } from '@/types/comments';
import type { Task } from '@/types/tasks';

export const PROJECT_STATUSES = ['active', 'completed', 'archived'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const DEFAULT_PROJECT_STATUS: ProjectStatus = 'active';

export const SORT_FIELDS = ['projectName', 'createdAt'] as const;
export type SortField = (typeof SORT_FIELDS)[number];

export const SORT_ORDERS = ['asc', 'desc'] as const;
export type SortOrder = (typeof SORT_ORDERS)[number];

export const STATUS_LABELS: Record<ProjectStatus, string> = {
    active: 'Active',
    completed: 'Completed',
    archived: 'Archived',
};

export type Project = {
    projectId: number;
    projectName: string;
    projectDescription: string | null;
    projectStatus: ProjectStatus;
    createdAt: string;
    currentUserRole: MemberRole;
};

export type ProjectPermissions = {
    isProjectManageAllowed: boolean;
    isTaskEditAllowed: boolean;
    isTaskDeleteAllowed: boolean;
    isLabelManageAllowed: boolean;
    isDoneTaskReopenAllowed: boolean;
    isCommentWriteAllowed: boolean;
    isAnyCommentModifyAllowed: boolean;
    isWorkSessionAllowed: boolean;
};

export type ProjectInput = {
    projectName: string;
    projectDescription: string | null;
    projectStatus: ProjectStatus;
};

export type ProjectFormValues = {
    projectName: string;
    projectDescription?: string;
    projectStatus: ProjectStatus;
};

export type ProjectOption = Pick<Project, 'projectId' | 'projectName'>;

export type ProjectsQuery = {
    search?: string;
    status?: ProjectStatus;
    sortBy?: SortField;
    sortOrder?: SortOrder;
    page?: number;
};

export type ExpandedProjectData = {
    tasks: Task[];
    taskPageInfo: PageInfo;
    labels: Label[];
    members: ProjectMember[];
    candidates: UserSummary[];
    selectedLabelIds: number[];
    comments: ProjectComment[];
    timeLog: TaskTimeLog | null;
};
