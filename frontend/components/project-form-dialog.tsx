'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { Project, ProjectFormValues, ProjectStatus } from '@/types/projects';

type ProjectFormDialogProps = {
    open: boolean;
    project?: Project | null;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: ProjectFormValues) => void;
};

const NAME_MAX = 100;
const DESCRIPTION_MAX = 500;

const statusOptions: { value: ProjectStatus; label: string }[] = [
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
    { value: 'archived', label: 'Archived' },
];

export function ProjectFormDialog({ open, project, onClose, onSubmit, error }: ProjectFormDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const isEdit = Boolean(project);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState<ProjectStatus>('active');
    const [nameError, setNameError] = useState<string | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) {
            setName(project?.projectName ?? '');
            setDescription(project?.projectDescription ?? '');
            setStatus(project?.projectStatus ?? 'active');
            setNameError(null);
            dialog.showModal();
        }

        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open, project]);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const trimmedName = name.trim();
        if (!trimmedName) {
            setNameError('Name is required.');
            return;
        }
        if (trimmedName.length > NAME_MAX) {
            setNameError(`Name must be at most ${NAME_MAX} characters.`);
            return;
        }

        onSubmit({
            projectName: trimmedName,
            projectDescription: description.trim() || undefined,
            projectStatus: status,
        });
    }

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            aria-labelledby="project-form-title"
            className="m-auto w-[min(100%-2rem,32rem)] rounded-xl border border-zinc-200 bg-white p-0 text-zinc-900 backdrop:bg-zinc-900/40"
        >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-5 py-4">
                <div>
                    <h2 id="project-form-title" className="text-lg font-semibold">
                        {isEdit ? 'Edit project' : 'New project'}
                    </h2>
                    <p className="mt-1 text-sm text-zinc-600">
                        {isEdit ? 'Update the project details.' : 'Add a name and optional details.'}
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-teal-900"
                >
                    <X size={18} aria-hidden="true" />
                </button>
            </div>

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
                <div className="flex justify-end gap-2 border-t border-zinc-100 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="h-10 rounded-lg border border-zinc-300 px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="h-10 rounded-lg bg-teal-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900"
                    >
                        {isEdit ? 'Save changes' : 'Create project'}
                    </button>
                </div>
            </form>
        </dialog>
    );
}