'use client';

import { useState, useTransition } from 'react';
import { AppHeader } from '@/components/app-header';
import { ProjectList } from '@/components/project-list';
import { ProjectFormDialog } from '@/components/project-form-dialog';
import { ConfirmDialog } from '@/components/confirm-dialog';
import { createProjectAction, deleteProjectAction, updateProjectAction } from '@/lib/projects.actions';
import type { Project, ProjectFormValues } from '@/types/projects';

type ProjectsViewProps = {
    projects: Project[];
};

type FormState =
    | { mode: 'closed' }
    | { mode: 'create' }
    | { mode: 'edit'; project: Project };

export function ProjectsView({ projects }: ProjectsViewProps) {
    const [formState, setFormState] = useState<FormState>({ mode: 'closed' });
    const [formError, setFormError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
    const [isDeleting, startDeleteTransition] = useTransition();

    function openCreate() {
        setFormState({ mode: 'create' });
        setFormError(null);
    }

    function openEdit(project: Project) {
        setFormState({ mode: 'edit', project });
        setFormError(null);
    }

    function closeForm() {
        setFormState({ mode: 'closed' });
        setFormError(null);
    }

    function handleSubmit(values: ProjectFormValues) {
        startTransition(async () => {
            const result = formState.mode === 'edit'
                ? await updateProjectAction(formState.project.projectId, values)
                : await createProjectAction(values);

            if (result.error) {
                setFormError(result.error);
                return;
            }

            closeForm();
        });
    }

    function handleDelete(project: Project) {
        setDeleteError(null);
        setProjectToDelete(project);
    }

    function confirmDelete() {
        if (!projectToDelete) return;
        const id = projectToDelete.projectId;

        startDeleteTransition(async () => {
            const result = await deleteProjectAction(id);
            setProjectToDelete(null);
            if (result.error) {
                setDeleteError(result.error);
            }
        });
    }

    return (
        <>
            <AppHeader onNewProject={openCreate} />

            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                {deleteError && (
                    <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                        {deleteError}
                    </p>
                )}
                <ProjectList
                    projects={projects}
                    onCreate={openCreate}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                />
            </main>

            <ProjectFormDialog
                open={formState.mode !== 'closed'}
                project={formState.mode === 'edit' ? formState.project : null}
                error={formError}
                isPending={isPending}
                onClose={closeForm}
                onSubmit={handleSubmit}
            />

            <ConfirmDialog
                isOpen={projectToDelete !== null}
                title="Delete project"
                message={projectToDelete ? `Delete "${projectToDelete.projectName}"? This can't be undone.` : ''}
                confirmLabel="Delete"
                pendingLabel="Deleting…"
                isPending={isDeleting}
                onConfirm={confirmDelete}
                onCancel={() => setProjectToDelete(null)}
            />
        </>
    );
}