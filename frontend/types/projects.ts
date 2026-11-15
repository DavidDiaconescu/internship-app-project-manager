// CHANGED: the status list is the single source of truth; the type and the labels are derived from it.
// A new backend status = add it here (+ its label below and its colours in lib/project-status.ts);
// the form options and the badge pick it up automatically
export const PROJECT_STATUSES = ['active', 'completed', 'archived'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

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

// NEW (moved from lib/projects.service.ts): the body sent to the backend on create/update.
// Not the same as ProjectFormValues: here a missing description is null, which tells PATCH to clear it,
// while undefined in ProjectFormValues would mean "don't change this field"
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

}