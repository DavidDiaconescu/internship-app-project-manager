import { getTodayIsoDate } from '@/lib/common/format-date';
import { isTaskDone } from '@/lib/tasks/task-status';
import type { TaskStatus } from '@/types/tasks';

export type DueDateState = 'overdue' | 'soon' | 'upcoming';

const SOON_DAYS = 3;
const DAY_MS = 24 * 60 * 60 * 1000;

export const DUE_DATE_CLASSES: Record<DueDateState, string> = {
    overdue: 'bg-red-50 text-red-800',
    soon: 'bg-amber-50 text-amber-800',
    upcoming: 'bg-zinc-100 text-zinc-700',
};

export function getDueDateState(dueDate: string, status: TaskStatus): DueDateState {
    if (isTaskDone(status)) return 'upcoming';

    const today = Date.parse(getTodayIsoDate());
    const daysLeft = (Date.parse(dueDate) - today) / DAY_MS;

    if (daysLeft < 0) return 'overdue';
    if (daysLeft <= SOON_DAYS) return 'soon';
    return 'upcoming';
}
