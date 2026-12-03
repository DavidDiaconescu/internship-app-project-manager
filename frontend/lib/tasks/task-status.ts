import { getBadgeStyle, type BadgeColors, type BadgeStyle } from '@/lib/common/badge-style';
import {
    DONE_TASK_STATUS,
    TASK_PRIORITY_LABELS,
    TASK_STATUS_LABELS,
    type TaskPriority,
    type TaskStatus,
} from '@/types/tasks';

const TASK_STATUS_COLORS: Record<TaskStatus, BadgeColors> = {
    to_do: { badge: 'bg-zinc-100 text-zinc-700', dot: 'bg-zinc-500' },
    in_progress: { badge: 'bg-blue-50 text-blue-800', dot: 'bg-blue-600' },
    done: { badge: 'bg-emerald-50 text-emerald-800', dot: 'bg-emerald-600' },
};

const TASK_PRIORITY_COLORS: Record<TaskPriority, BadgeColors> = {
    low: { badge: 'bg-sky-50 text-sky-800', dot: 'bg-sky-500' },
    medium: { badge: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500' },
    high: { badge: 'bg-red-50 text-red-800', dot: 'bg-red-600' },
};

export function getTaskStatusStyle(status: string): BadgeStyle {
    return getBadgeStyle(status, TASK_STATUS_COLORS, TASK_STATUS_LABELS);
}

export function getTaskPriorityStyle(priority: string): BadgeStyle {
    return getBadgeStyle(priority, TASK_PRIORITY_COLORS, TASK_PRIORITY_LABELS);
}

export function isTaskDone(status: TaskStatus): boolean {
    return status === DONE_TASK_STATUS;
}
