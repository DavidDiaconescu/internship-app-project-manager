import { CalendarDays, MessageSquare, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/common/badge';
import { IconButton } from '@/components/common/icon-button';
import { LabelChip } from '@/components/labels/label-chip';
import { StatusBadge } from '@/components/common/status-badge';
import { TextButton } from '@/components/common/text-button';
import { formatDate } from '@/lib/common/format-date';
import { DUE_DATE_CLASSES, getDueDateState } from '@/lib/tasks/task-due-date';
import { getCommentsButtonId, getCommentsPanelId } from '@/lib/tasks/task-comments-ids';
import { getTaskPriorityStyle, getTaskStatusStyle } from '@/lib/tasks/task-status';
import type { ProjectPermissions } from '@/types/projects';
import type { Task, TaskStatus } from '@/types/tasks';

type TaskItemProps = {
    task: Task;
    permissions: ProjectPermissions;
    isSelected: boolean;
    onSelect: (task: Task) => void;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
};

export function TaskItem({ task, permissions, isSelected, onSelect, onEdit, onDelete }: TaskItemProps) {
    return (
        <article
            className={`flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-start sm:justify-between ${
                isSelected ? 'border-teal-600 bg-teal-50/40 ring-1 ring-teal-600' : 'border-zinc-200 bg-zinc-50'
            }`}
        >
            <div className="min-w-0 flex-1">
                <h4 className="truncate text-sm font-medium text-zinc-900">{task.taskName}</h4>

                {task.taskDescription && (
                    <p className="mt-1 line-clamp-2 text-sm text-zinc-600">{task.taskDescription}</p>
                )}

                <div className="mt-2 flex flex-wrap items-center gap-2">
                    <StatusBadge style={getTaskStatusStyle(task.taskStatus)} />
                    <StatusBadge style={getTaskPriorityStyle(task.taskPriority)} />

                    {task.taskDueDate && <DueDate dueDate={task.taskDueDate} status={task.taskStatus} />}
                </div>

                {task.labels.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`Labels of ${task.taskName}`}>
                        {task.labels.map((label) => (
                            <li key={label.labelId} className="min-w-0">
                                <LabelChip label={label} />
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="flex shrink-0 items-center gap-1">
                <TextButton
                    variant={isSelected ? 'accent' : 'default'}
                    id={getCommentsButtonId(task.taskId)}
                    onClick={() => onSelect(task)}
                    aria-pressed={isSelected}
                    aria-controls={isSelected ? getCommentsPanelId(task.taskId) : undefined}
                    aria-label={`Comments on ${task.taskName}`}
                    className="h-9 px-2"
                >
                    <MessageSquare size={16} aria-hidden="true" />
                    Comments
                </TextButton>
                {permissions.isTaskEditAllowed && (
                    <IconButton icon={Pencil} label={`Edit ${task.taskName}`} onClick={() => onEdit(task)} />
                )}
                {permissions.isTaskDeleteAllowed && (
                    <IconButton
                        icon={Trash2}
                        label={`Delete ${task.taskName}`}
                        onClick={() => onDelete(task)}
                        variant="danger"
                    />
                )}
            </div>
        </article>
    );
}

type DueDateProps = {
    dueDate: string;
    status: TaskStatus;
};

function DueDate({ dueDate, status }: DueDateProps) {
    const state = getDueDateState(dueDate, status);

    return (
        <Badge className={DUE_DATE_CLASSES[state]}>
            <CalendarDays size={14} aria-hidden="true" />
            {state === 'overdue' ? 'Overdue' : 'Due'} {formatDate(dueDate)}
        </Badge>
    );
}
