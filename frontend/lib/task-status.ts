import { TASK_PRIORITY_LABELS, TASK_STATUS_LABELS, type TaskPriority, type TaskStatus } from '@/types/tasks';

type BadgeStyle = { label: string; badge: string; dot: string };
type BadgeColors = Omit<BadgeStyle, 'label'>;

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

const UNKNOWN_BADGE_COLORS: BadgeColors = { badge: 'bg-zinc-100 text-zinc-700', dot: 'bg-zinc-400' };

export function getTaskStatusStyle(status: string): BadgeStyle {
    const colors = TASK_STATUS_COLORS[status as TaskStatus];
    if (!colors) return { label: status, ...UNKNOWN_BADGE_COLORS };
    return { label: TASK_STATUS_LABELS[status as TaskStatus], ...colors };
}

export function getTaskPriorityStyle(priority: string): BadgeStyle {
    const colors = TASK_PRIORITY_COLORS[priority as TaskPriority];
    if (!colors) return { label: priority, ...UNKNOWN_BADGE_COLORS };
    return { label: TASK_PRIORITY_LABELS[priority as TaskPriority], ...colors };
}
