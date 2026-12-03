import type { Label } from '@/types/labels';

export const TASK_STATUSES = ['to_do', 'in_progress', 'done'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const;
export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export const DEFAULT_TASK_STATUS: TaskStatus = 'to_do';
export const DONE_TASK_STATUS: TaskStatus = 'done';
export const DEFAULT_TASK_PRIORITY: TaskPriority = 'low';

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
    labels: Label[];
    createdAt: string;
};

export type TaskInput = {
    taskName: string;
    taskDescription: string | null;
    taskStatus: TaskStatus;
    taskPriority: TaskPriority;
    taskDueDate: string | null;
};

export type CreateTaskInput = TaskInput & {
    labelIds?: number[];
};

export type TaskFormValues = {
    taskName: string;
    taskDescription?: string;
    taskStatus: TaskStatus;
    taskPriority: TaskPriority;
    taskDueDate?: string;
    labelIds?: number[];
};
