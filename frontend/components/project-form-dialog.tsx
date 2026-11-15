'use client';

import { ReusableModal } from '@/components/reusable-modal';
import { ProjectForm } from '@/components/project-form';
import type { Project, ProjectFormValues } from '@/types/projects';

type ProjectFormDialogProps = {
    open: boolean;
    project?: Project | null;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: ProjectFormValues) => void;
    isPending: boolean;
};

export function ProjectFormDialog({ open, project, onClose, onSubmit, error, isPending }: ProjectFormDialogProps) {
    const isEdit = Boolean(project);

    return (
        <ReusableModal
            isOpen={open}
            onClose={onClose}
            title={isEdit ? 'Edit project' : 'New project'}
            description={isEdit ? 'Update the project details.' : 'Add a name and optional details.'}
        >
            {open && (
                <ProjectForm
                    project={project}
                    error={error}
                    isPending={isPending}
                    onClose={onClose}
                    onSubmit={onSubmit}
                />
            )}
        </ReusableModal>
    );
}
