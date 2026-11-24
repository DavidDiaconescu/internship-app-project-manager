'use client';

import { useState, useTransition } from 'react';
import { AppHeader } from '@/components/general/app-header';
import { ProjectList } from '@/components/projects/project-list';
import { ProjectForm } from '@/components/projects/project-form';
import { ErrorMessage } from '@/components/common/error-message';
import { ReusableModal } from '@/components/common/reusable-modal';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { createProjectAction, deleteProjectAction, updateProjectAction } from '@/lib/projects/projects.actions';
import { ProjectToolbar } from '@/components/projects/project-toolbar';
import { useExpandedProject } from '@/lib/projects/use-expanded-project';
import type { Project, ProjectFormValues, ProjectsQuery } from '@/types/projects';
import type { Task } from '@/types/tasks';

type ProjectsViewProps = {
    projects: Project[];
    query: ProjectsQuery;
    expandedProjectId?: number;
    tasks: Task[];
    totalTasks: number;
};

type FormState = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; project: Project };

export function ProjectsView({ projects, query, expandedProjectId, tasks, totalTasks }: ProjectsViewProps) {
    const { toggleExpanded } = useExpandedProject();
    const [formState, setFormState] = useState<FormState>({ mode: 'closed' });
    const [formError, setFormError] = useState<string | null>(null);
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

    async function handleSubmit(values: ProjectFormValues): Promise<void> {
        const result =
            formState.mode === 'edit'
                ? await updateProjectAction(formState.project.projectId, values)
                : await createProjectAction(values);

        if (result.error) {
            setFormError(result.error);
            return;
        }

        closeForm();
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
                <ProjectToolbar query={query} />

                <ErrorMessage message={deleteError} className="mb-4" />
                <ProjectList
                    projects={projects}
                    expandedProjectId={expandedProjectId}
                    tasks={tasks}
                    totalTasks={totalTasks}
                    onToggleExpanded={toggleExpanded}
                    onCreate={openCreate}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                />
            </main>

            <ReusableModal
                isOpen={formState.mode !== 'closed'}
                onClose={closeForm}
                title={formState.mode === 'edit' ? 'Edit project' : 'New project'}
                description={
                    formState.mode === 'edit' ? 'Update the project details.' : 'Add a name and optional details.'
                }
            >
                <ProjectForm
                    project={formState.mode === 'edit' ? formState.project : null}
                    error={formError}
                    onClose={closeForm}
                    onSubmit={handleSubmit}
                />
            </ReusableModal>

            <ConfirmDialog
                isOpen={projectToDelete !== null}
                title="Delete project"
                message={
                    projectToDelete
                        ? `Delete "${projectToDelete.projectName}" and all its tasks? This can't be undone.`
                        : ''
                }
                confirmLabel="Delete"
                pendingLabel="Deleting…"
                isPending={isDeleting}
                onConfirm={confirmDelete}
                onCancel={() => setProjectToDelete(null)}
            />
        </>
    );
}
