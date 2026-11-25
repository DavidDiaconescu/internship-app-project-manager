'use client';

import { useState, useTransition } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/common/button';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { ErrorMessage } from '@/components/common/error-message';
import { ReusableModal } from '@/components/common/reusable-modal';
import { TaskForm } from '@/components/tasks/task-form';
import { TaskList } from '@/components/tasks/task-list';
import { createTaskAction, deleteTaskAction, updateTaskAction } from '@/lib/tasks/tasks.actions';
import type { Task, TaskFormValues } from '@/types/tasks';

type ProjectTasksProps = {
    projectId: number;
    tasks: Task[];
    totalTasks: number;
    isReadOnly: boolean;
    projectStatusLabel: string;
};

type FormState = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; task: Task };

export function ProjectTasks({ projectId, tasks, totalTasks, isReadOnly, projectStatusLabel }: ProjectTasksProps) {
    const [formState, setFormState] = useState<FormState>({ mode: 'closed' });
    const [formError, setFormError] = useState<string | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
    const [isDeleting, startDeleteTransition] = useTransition();

    function openCreate() {
        setFormState({ mode: 'create' });
        setFormError(null);
    }

    function openEdit(task: Task) {
        setFormState({ mode: 'edit', task });
        setFormError(null);
    }

    function closeForm() {
        setFormState({ mode: 'closed' });
        setFormError(null);
    }

    async function handleSubmit(values: TaskFormValues): Promise<void> {
        const result =
            formState.mode === 'edit'
                ? await updateTaskAction(formState.task.taskId, values)
                : await createTaskAction(projectId, values);

        if (result.error) {
            setFormError(result.error);
            return;
        }

        closeForm();
    }

    function handleDelete(task: Task) {
        setDeleteError(null);
        setTaskToDelete(task);
    }

    function confirmDelete() {
        if (!taskToDelete) return;
        const id = taskToDelete.taskId;

        startDeleteTransition(async () => {
            const result = await deleteTaskAction(id);
            setTaskToDelete(null);
            if (result.error) {
                setDeleteError(result.error);
            }
        });
    }

    return (
        <section className="mt-4 border-t border-zinc-100 pt-4" aria-label="Project tasks">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-zinc-900">
                    Tasks <span className="font-normal text-zinc-500">({totalTasks})</span>
                </h3>
                {!isReadOnly && (
                    <Button onClick={openCreate}>
                        <Plus size={16} aria-hidden="true" />
                        Add task
                    </Button>
                )}
            </div>

            {isReadOnly && (
                <p className="mb-3 rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-600">
                    This project is {projectStatusLabel.toLowerCase()}. Tasks are read-only.
                </p>
            )}

            <ErrorMessage message={deleteError} className="mb-3" />

            <TaskList tasks={tasks} isReadOnly={isReadOnly} onEdit={openEdit} onDelete={handleDelete} />

            <ReusableModal
                isOpen={formState.mode !== 'closed'}
                onClose={closeForm}
                title={formState.mode === 'edit' ? 'Edit task' : 'New task'}
                description={
                    formState.mode === 'edit' ? 'Update the task details.' : 'Add a name and optional details.'
                }
            >
                <TaskForm
                    task={formState.mode === 'edit' ? formState.task : null}
                    error={formError}
                    onClose={closeForm}
                    onSubmit={handleSubmit}
                />
            </ReusableModal>

            <ConfirmDialog
                isOpen={taskToDelete !== null}
                title="Delete task"
                message={`Delete "${taskToDelete?.taskName ?? ''}"? This cannot be undone.`}
                confirmLabel="Delete"
                pendingLabel="Deleting…"
                isPending={isDeleting}
                onConfirm={confirmDelete}
                onCancel={() => setTaskToDelete(null)}
            />
        </section>
    );
}
