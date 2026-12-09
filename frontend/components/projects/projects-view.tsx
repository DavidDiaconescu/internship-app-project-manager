'use client';

import { AppHeader } from '@/components/general/app-header';
import { CurrentUserProvider } from '@/components/auth/current-user-provider';
import { ProjectList } from '@/components/projects/project-list';
import { ProjectForm } from '@/components/projects/project-form';
import { ErrorMessage } from '@/components/common/error-message';
import { ReusableModal } from '@/components/common/reusable-modal';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { createProjectAction, deleteProjectAction, updateProjectAction } from '@/lib/projects/projects.actions';
import { ProjectToolbar } from '@/components/projects/project-toolbar';
import { useEntityDialogs } from '@/hooks/common/use-entity-dialogs';
import { useExpandedProject } from '@/hooks/projects/use-expanded-project';
import { useUpdateQuery } from '@/hooks/projects/use-update-query';
import type { PageInfo } from '@/lib/common/pagination';
import type { User } from '@/types/auth';
import type { ExpandedProjectData, Project, ProjectFormValues, ProjectsQuery } from '@/types/projects';

type ProjectsViewProps = {
    user: User;
    projects: Project[];
    pageInfo: PageInfo;
    query: ProjectsQuery;
    expandedProjectId?: number;
    expanded: ExpandedProjectData;
};

export function ProjectsView({ user, projects, pageInfo, query, expandedProjectId, expanded }: ProjectsViewProps) {
    const { toggleExpanded } = useExpandedProject();
    const { updateQuery } = useUpdateQuery(query);
    const isFiltering = Boolean(query.search || query.status);
    const dialogs = useEntityDialogs<Project>();
    const projectToDelete = dialogs.itemToDelete;

    async function handleSubmit(values: ProjectFormValues): Promise<void> {
        await dialogs.submitForm((project) =>
            project ? updateProjectAction(project.projectId, values) : createProjectAction(values),
        );
    }

    function confirmDelete() {
        dialogs.confirmDelete((project) => deleteProjectAction(project.projectId));
    }

    return (
        <CurrentUserProvider user={user}>
            <AppHeader user={user} onNewProject={dialogs.openCreate} />

            <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
                <ProjectToolbar query={query} />

                <ErrorMessage message={dialogs.deleteError} className="mb-4" />
                <ProjectList
                    projects={projects}
                    pageInfo={pageInfo}
                    isFiltering={isFiltering}
                    onClearFilters={() => updateQuery({ search: undefined, status: undefined })}
                    expandedProjectId={expandedProjectId}
                    expanded={expanded}
                    onToggleExpanded={toggleExpanded}
                    onCreate={dialogs.openCreate}
                    onEdit={dialogs.openEdit}
                    onDelete={dialogs.requestDelete}
                />
            </main>

            <ReusableModal
                isOpen={dialogs.isFormOpen}
                onClose={dialogs.closeForm}
                title={dialogs.editingItem ? 'Edit project' : 'New project'}
                description={dialogs.editingItem ? 'Update the project details.' : 'Add a name and optional details.'}
            >
                <ProjectForm
                    project={dialogs.editingItem}
                    error={dialogs.formError}
                    onClose={dialogs.closeForm}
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
                isPending={dialogs.isDeleting}
                onConfirm={confirmDelete}
                onCancel={dialogs.cancelDelete}
            />
        </CurrentUserProvider>
    );
}
