'use client';

import { ReusableModal } from '@/components/reusable-modal';
import { TaskForm } from '@/components/task-form';
import type { Task, TaskFormValues } from '@/types/tasks';

type TaskFormDialogProps = {
    isOpen: boolean;
    task?: Task | null;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: TaskFormValues) => Promise<void>;
};

export function TaskFormDialog({ isOpen, task, error, onClose, onSubmit }: TaskFormDialogProps) {
    const isEdit = Boolean(task);

    return (
        <ReusableModal
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? 'Edit task' : 'New task'}
            description={isEdit ? 'Update the task details.' : 'Add a name and optional details.'}
        >
            {isOpen && <TaskForm task={task} error={error} onClose={onClose} onSubmit={onSubmit} />}
        </ReusableModal>
    );
}
