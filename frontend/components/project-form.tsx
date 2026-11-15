'use client';

// NEW: the project form (fields, their state and validation), moved out of project-form-dialog.tsx.
// It is mounted only while the dialog is open, so its fields start directly from `project` (no useEffect needed)
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/button';
import { DESCRIPTION_MAX, NAME_MAX, validateProjectName } from '@/lib/project-validation';
import {
    PROJECT_STATUSES,
    STATUS_LABELS,
    type Project,
    type ProjectFormValues,
    type ProjectStatus,
} from '@/types/projects';

// CHANGED: the options are built from PROJECT_STATUSES and STATUS_LABELS instead of a hand-written list
const statusOptions = PROJECT_STATUSES.map((value) => ({ value, label: STATUS_LABELS[value] }));

type ProjectFormProps = {
    project?: Project | null;
    error: string | null;
    isPending: boolean;
    onClose: () => void;
    onSubmit: (values: ProjectFormValues) => void;
};

export function ProjectForm({ project, error, isPending, onClose, onSubmit }: ProjectFormProps) {
    const isEdit = Boolean(project);

    const [name, setName] = useState(project?.projectName ?? '');
    const [description, setDescription] = useState(project?.projectDescription ?? '');
    const [status, setStatus] = useState<ProjectStatus>(project?.projectStatus ?? 'active');
    const [nameError, setNameError] = useState<string | null>(null);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        // CHANGED: the name rules moved to validateProjectName (lib/project-validation.ts), a pure function
        const validationError = validateProjectName(name);
        if (validationError) {
            setNameError(validationError);
            return;
        }

        onSubmit({
            projectName: name.trim(),
            projectDescription: description.trim() || undefined,
            projectStatus: status,
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-5">
            <div className="flex flex-col gap-1.5">
                <label htmlFor="project-name" className="text-sm font-medium">
                    Name <span className="text-red-700">*</span>
                </label>
                <input
                    id="project-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                        setName(event.target.value);
                        if (nameError) setNameError(null);
                    }}
                    maxLength={NAME_MAX}
                    autoComplete="off"
                    placeholder="Website redesign"
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? 'project-name-error' : undefined}
                    className={`h-10 rounded-lg border px-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:ring-2 ${
                        nameError
                            ? 'border-red-600 focus:ring-red-100'
                            : 'border-zinc-300 focus:border-teal-700 focus:ring-teal-100'
                    }`}
                />
                {nameError && (
                    <p id="project-name-error" className="text-sm text-red-700">
                        {nameError}
                    </p>
                )}
            </div>

            <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between">
                    <label htmlFor="project-description" className="text-sm font-medium">
                        Description <span className="font-normal text-zinc-500">(optional)</span>
                    </label>
                    <span className="text-xs text-zinc-500">
                        {description.length} / {DESCRIPTION_MAX}
                    </span>
                </div>
                <textarea
                    id="project-description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    maxLength={DESCRIPTION_MAX}
                    rows={4}
                    placeholder="What is this project about?"
                    className="resize-y rounded-lg border border-zinc-300 px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                />
            </div>

            <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium">Status</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {statusOptions.map((option) => (
                        <label
                            key={option.value}
                            className={`flex h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition-colors ${
                                status === option.value
                                    ? 'border-teal-700 bg-teal-50 text-teal-900'
                                    : 'border-zinc-300 hover:bg-zinc-50'
                            }`}
                        >
                            <input
                                type="radio"
                                name="project-status"
                                value={option.value}
                                checked={status === option.value}
                                onChange={() => setStatus(option.value)}
                                className="accent-teal-800"
                            />
                            {option.label}
                        </label>
                    ))}
                </div>
            </fieldset>
            {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                    {error}
                </p>
            )}
            {/* CHANGED: Cancel and Submit use the shared Button */}
            <div className="flex justify-end gap-2 border-t border-zinc-100 pt-4">
                <Button variant="secondary" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" disabled={isPending}>
                    {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create project'}
                </Button>
            </div>
        </form>
    );
}