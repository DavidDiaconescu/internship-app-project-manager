import type { Label } from '@/types/labels';
import type { Task } from '@/types/tasks';

export const PROJECT_STATUSES = ['active', 'completed', 'archived'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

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

export type PaginatedProjects = {
    items: Project[];
    total: number;
    page: number;
    limit: number;
};

export type ProjectsQuery = {
    search?: string;
    status?: ProjectStatus;
    sortBy?: SortField;
    sortOrder?: SortOrder;
    page?: number;
};

export type ExpandedProjectData = {
    tasks: Task[];
    totalTasks: number;
    labels: Label[];
    selectedLabelIds: number[];
};
