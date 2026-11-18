'use client';

import { useState, useTransition } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/button';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { TaskFormDialog } from '@/components/task-form-dialog';
import { TaskList } from '@/components/task-list';
import type { Task } from '@/types/tasks';

type ProjectTasksProps = {
    projectId: number;
    tasks: Task[];
};

type FormState = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; task: Task };

export function ProjectTasks({ tasks }: ProjectTasksProps) {
    const [formState, setFormState] = useState<FormState>({ mode: 'closed' });
    const [formError, setFormError] = useState<string | null>(null);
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

    async function handleSubmit(): Promise<void> {
        closeForm();
    }

    function handleDelete(task: Task) {
        setTaskToDelete(task);
    }

    function confirmDelete() {
        startDeleteTransition(() => {
            setTaskToDelete(null);
        });
    }

    return (
        <section className="mt-4 border-t border-zinc-100 pt-4" aria-label="Project tasks">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-zinc-900">
                    Tasks <span className="font-normal text-zinc-500">({tasks.length})</span>
                </h3>
                <Button onClick={openCreate}>
                    <Plus size={16} aria-hidden="true" />
                    Add task
                </Button>
            </div>

            <TaskList tasks={tasks} onEdit={openEdit} onDelete={handleDelete} />

            <TaskFormDialog
                isOpen={formState.mode !== 'closed'}
                task={formState.mode === 'edit' ? formState.task : null}
                error={formError}
                onClose={closeForm}
                onSubmit={handleSubmit}
            />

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
