import { CalendarDays, Pencil, Trash2 } from 'lucide-react';
import { IconButton } from '@/components/icon-button';
import { StatusBadge } from '@/components/status-badge';
import { formatDate } from '@/lib/format-date';
import { getTaskPriorityStyle, getTaskStatusStyle } from '@/lib/task-status';
import type { Task } from '@/types/tasks';

type TaskItemProps = {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
};

export function TaskItem({ task, onEdit, onDelete }: TaskItemProps) {
    return (
        <article className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-medium text-zinc-900">{task.taskName}</h3>

                {task.taskDescription && (
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-600">{task.taskDescription}</p>
                )}

                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <StatusBadge style={getTaskStatusStyle(task.taskStatus)} />
                    <StatusBadge style={getTaskPriorityStyle(task.taskPriority)} />

                    {task.taskDueDate && (
                        <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                            <CalendarDays size={13} aria-hidden="true" />
                            Due {formatDate(task.taskDueDate)}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
                <IconButton icon={Pencil} label={`Edit ${task.taskName}`} onClick={() => onEdit(task)} />
                <IconButton
                    icon={Trash2}
                    label={`Delete ${task.taskName}`}
                    onClick={() => onDelete(task)}
                    variant="danger"
                />
            </div>
        </article>
    );
}
