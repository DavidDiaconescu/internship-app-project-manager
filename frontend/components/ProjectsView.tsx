'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/app-header';
import { ProjectList } from '@/components/project-list';
import { ProjectFormDialog } from '@/components/project-form-dialog';
import { createProjectAction, deleteProjectAction, updateProjectAction } from '@/lib/projects.actions';
import type { Project, ProjectFormValues } from '@/types/projects';

type ProjectsViewProps = {
    projects: Project[];
};

export function ProjectsView({ projects }: ProjectsViewProps) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [formError, setFormError] = useState<string | null>(null);

    function openCreate() {
        setEditingProject(null);
        setFormError(null);
        setIsFormOpen(true);
    }

    function openEdit(project: Project) {
        setEditingProject(project);
        setFormError(null);
        setIsFormOpen(true);
    }

    function closeForm() {
        setIsFormOpen(false);
        setEditingProject(null);
        setFormError(null);
    }

    async function handleSubmit(values: ProjectFormValues) {
        const result = editingProject
            ? await updateProjectAction(editingProject.projectId, values)
            : await createProjectAction(values);

        if (result.error) {
            setFormError(result.error); // keep the dialog open and show the backend message
            return;
        }

        closeForm(); // the list reloads by itself, thanks to revalidatePath
    }

    async function handleDelete(project: Project) {
        if (!window.confirm(`Delete "${project.projectName}"?`)) return;
        await deleteProjectAction(project.projectId);
    }

    return (
        <>
            <AppHeader onNewProject={openCreate} />

            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <ProjectList
                    projects={projects}
                    onCreate={openCreate}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                />
            </main>

            <ProjectFormDialog
                open={isFormOpen}
                project={editingProject}
                error={formError}
                onClose={closeForm}
                onSubmit={handleSubmit}
            />
        </>
    );
}