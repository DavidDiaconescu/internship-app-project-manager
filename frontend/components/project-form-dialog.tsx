'use client';

import { ReusableModal } from '@/components/reusable-modal';
import { ProjectForm } from '@/components/project-form';
import type { Project, ProjectFormValues } from '@/types/projects';

// CHANGED
type ProjectFormDialogProps = {
    isOpen: boolean;
    project?: Project | null;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: ProjectFormValues) => Promise<void>;
};

// CHANGED
export function ProjectFormDialog({ isOpen, project, onClose, onSubmit, error }: ProjectFormDialogProps) {
    const isEdit = Boolean(project);

    return (
        <ReusableModal
            isOpen={isOpen}
            onClose={onClose}
            title={isEdit ? 'Edit project' : 'New project'}
            description={isEdit ? 'Update the project details.' : 'Add a name and optional details.'}
        >
            {isOpen && (
                <ProjectForm
                    project={project}
                    error={error}
                    onClose={onClose}
                    onSubmit={onSubmit}
                />
            )}
        </ReusableModal>
    );
}
