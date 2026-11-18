import { ListTodo } from 'lucide-react';
import { EmptyState } from '@/components/common/empty-state';
import { TaskItem } from '@/components/tasks/task-item';
import type { Task } from '@/types/tasks';

type TaskListProps = {
    tasks: Task[];
    isReadOnly: boolean;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
};

export function TaskList({ tasks, isReadOnly, onEdit, onDelete }: TaskListProps) {
    if (tasks.length === 0) {
        return (
            <EmptyState
                title="No tasks yet"
                message={
                    isReadOnly ? 'This project has no tasks.' : 'Add a task to start tracking work on this project.'
                }
                icon={<ListTodo size={22} aria-hidden="true" />}
            />
        );
    }

    return (
        <ul className="flex flex-col gap-2" aria-label="Tasks">
            {tasks.map((task) => (
                <li key={task.taskId}>
                    <TaskItem task={task} isReadOnly={isReadOnly} onEdit={onEdit} onDelete={onDelete} />
                </li>
            ))}
        </ul>
    );
}
