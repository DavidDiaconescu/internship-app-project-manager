'use client';

import { ListTodo } from 'lucide-react';
import { EmptyState } from '@/components/common/empty-state';
import { TaskItem } from '@/components/tasks/task-item';
import { useTimeLog } from '@/hooks/work-sessions/use-time-log';
import type { ProjectPermissions } from '@/types/projects';
import type { Task } from '@/types/tasks';
import type { TaskTimeLog } from '@/types/work-sessions';

type TaskListProps = {
    tasks: Task[];
    timeLog: TaskTimeLog | null;
    permissions: ProjectPermissions;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
};

export function TaskList({ tasks, timeLog, permissions, onEdit, onDelete }: TaskListProps) {
    const timeLogView = useTimeLog();

    if (tasks.length === 0) {
        return (
            <EmptyState
                title="No tasks yet"
                message={
                    permissions.isTaskEditAllowed
                        ? 'Add a task to start tracking work on this project.'
                        : 'This project has no tasks.'
                }
                icon={<ListTodo size={22} aria-hidden="true" />}
            />
        );
    }

    return (
        <ul className="flex flex-col gap-2" aria-label="Tasks">
            {tasks.map((task) => {
                const isTimeLogOpen = timeLogView.openTaskId === task.taskId;
                const isTimeLogLoaded = timeLog?.taskId === task.taskId;

                return (
                    <li key={task.taskId}>
                        <TaskItem
                            task={task}
                            permissions={permissions}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            timeLog={{
                                isOpen: isTimeLogOpen,
                                isLoading: isTimeLogOpen && (timeLogView.isLoading || !isTimeLogLoaded),
                                sessions: isTimeLogLoaded ? timeLog.sessions : null,
                                onToggle: () => timeLogView.toggle(task.taskId),
                            }}
                        />
                    </li>
                );
            })}
        </ul>
    );
}
