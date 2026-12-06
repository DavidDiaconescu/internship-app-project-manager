import { ListTodo } from 'lucide-react';
import { EmptyState } from '@/components/common/empty-state';
import { TaskItem } from '@/components/tasks/task-item';
import type { ProjectPermissions } from '@/types/projects';
import type { Task } from '@/types/tasks';

type TaskListProps = {
    tasks: Task[];
    permissions: ProjectPermissions;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
};

export function TaskList({ tasks, permissions, onEdit, onDelete }: TaskListProps) {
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
            {tasks.map((task) => (
                <li key={task.taskId}>
                    <TaskItem task={task} permissions={permissions} onEdit={onEdit} onDelete={onDelete} />
                </li>
            ))}
        </ul>
    );
}
