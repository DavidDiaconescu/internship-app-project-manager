import { CalendarDays, ChevronDown, Clock, Pencil, Trash2 } from 'lucide-react';
import { Badge } from '@/components/common/badge';
import { IconButton } from '@/components/common/icon-button';
import { LabelChip } from '@/components/labels/label-chip';
import { StatusBadge } from '@/components/common/status-badge';
import { TextButton } from '@/components/common/text-button';
import { TimeLog } from '@/components/work-sessions/time-log';
import { SessionTimerButton } from '@/components/work-sessions/session-timer-button';
import { formatDate } from '@/lib/common/format-date';
import { DUE_DATE_CLASSES, getDueDateState } from '@/lib/tasks/task-due-date';
import { getTaskPriorityStyle, getTaskStatusStyle } from '@/lib/tasks/task-status';
import type { ProjectPermissions } from '@/types/projects';
import type { Task, TaskStatus } from '@/types/tasks';
import type { WorkSession } from '@/types/work-sessions';

type TimeLogState = {
    isOpen: boolean;
    isLoading: boolean;
    sessions: WorkSession[] | null;
    onToggle: () => void;
};

type TaskItemProps = {
    task: Task;
    permissions: ProjectPermissions;
    timeLog: TimeLogState;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
};

export function TaskItem({ task, permissions, timeLog, onEdit, onDelete }: TaskItemProps) {
    return (
        <article className="rounded-lg border border-zinc-200 bg-zinc-50 p-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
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

                    <TextButton
                        size="xs"
                        className="mt-2"
                        onClick={timeLog.onToggle}
                        aria-expanded={timeLog.isOpen}
                        aria-label={`Time log of ${task.taskName}`}
                    >
                        <Clock size={14} aria-hidden="true" />
                        Time log
                        <ChevronDown
                            size={14}
                            aria-hidden="true"
                            className={`transition-transform ${timeLog.isOpen ? 'rotate-180' : ''}`}
                        />
                    </TextButton>
                </div>

                <div className="flex shrink-0 items-start gap-1">
                    <SessionTimerButton task={task} isStartAllowed={permissions.isWorkSessionAllowed} />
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
            </div>

            {timeLog.isOpen && (
                <TimeLog taskName={task.taskName} sessions={timeLog.sessions} isLoading={timeLog.isLoading} />
            )}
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
