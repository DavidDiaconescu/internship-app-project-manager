'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { FormActions } from '@/components/common/form/form-actions';
import { RadioGroup } from '@/components/common/form/radio-group';
import { TextField } from '@/components/common/form/text-field';
import { TextareaField } from '@/components/common/form/textarea-field';
import { ErrorMessage } from '@/components/common/error-message';
import { DESCRIPTION_MAX, NAME_MAX, validateName } from '@/lib/common/validation';
import {
    PROJECT_STATUSES,
    STATUS_LABELS,
    type Project,
    type ProjectFormValues,
    type ProjectStatus,
} from '@/types/projects';

const statusOptions = PROJECT_STATUSES.map((value) => ({ value, label: STATUS_LABELS[value] }));

type ProjectFormProps = {
    project?: Project | null;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: ProjectFormValues) => Promise<void>;
};

export function ProjectForm({ project, error, onClose, onSubmit }: ProjectFormProps) {
    const isEdit = Boolean(project);

    const [name, setName] = useState(project?.projectName ?? '');
    const [description, setDescription] = useState(project?.projectDescription ?? '');
    const [status, setStatus] = useState<ProjectStatus>(project?.projectStatus ?? 'active');
    const [nameError, setNameError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    function handleNameChange(value: string) {
        setName(value);
        if (nameError) setNameError(null);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationError = validateName(name);
        if (validationError) {
            setNameError(validationError);
            return;
        }

        startTransition(async () => {
            await onSubmit({
                projectName: name.trim(),
                projectDescription: description.trim() || undefined,
                projectStatus: status,
            });
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-5">
            <TextField
                id="project-name"
                label="Name"
                required
                value={name}
                onChange={handleNameChange}
                maxLength={NAME_MAX}
                placeholder="Website redesign"
                error={nameError}
            />
            <TextareaField
                id="project-description"
                label="Description"
                value={description}
                onChange={setDescription}
                maxLength={DESCRIPTION_MAX}
                placeholder="What is this project about?"
            />
            <RadioGroup
                legend="Status"
                name="project-status"
                options={statusOptions}
                value={status}
                onChange={setStatus}
            />
            <ErrorMessage message={error} />
            <FormActions
                submitLabel={isEdit ? 'Save changes' : 'Create project'}
                isPending={isPending}
                onCancel={onClose}
            />
        </form>
    );
}
