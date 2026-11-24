export const TASK_STATUSES = ['to_do', 'in_progress', 'done'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
    to_do: 'To do',
    in_progress: 'In progress',
    done: 'Done',
};

export const TASK_PRIORITY_LABELS: Record<TaskPriority, string> = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
};

export type Task = {
    taskId: number;
    taskName: string;
    taskDescription: string | null;
    taskStatus: TaskStatus;
    taskPriority: TaskPriority;
    taskDueDate: string | null;
    projectId: number;
    createdAt: string;
};

export type TaskInput = {
    taskName: string;
    taskDescription: string | null;
    taskStatus: TaskStatus;
    taskPriority: TaskPriority;
    taskDueDate: string | null;
};

export type TaskFormValues = {
    taskName: string;
    taskDescription?: string;
    taskStatus: TaskStatus;
    taskPriority: TaskPriority;
    taskDueDate?: string;
};

export type PaginatedTasks = {
    items: Task[];
    total: number;
    page: number;
    limit: number;
};
