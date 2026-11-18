'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { Button } from '@/components/button';
import { DESCRIPTION_MAX, NAME_MAX, validateProjectName } from '@/lib/project-validation';
import {
    TASK_PRIORITIES,
    TASK_PRIORITY_LABELS,
    TASK_STATUSES,
    TASK_STATUS_LABELS,
    type Task,
    type TaskFormValues,
    type TaskPriority,
    type TaskStatus,
} from '@/types/tasks';

const statusOptions = TASK_STATUSES.map((value) => ({ value, label: TASK_STATUS_LABELS[value] }));
const priorityOptions = TASK_PRIORITIES.map((value) => ({ value, label: TASK_PRIORITY_LABELS[value] }));

type TaskFormProps = {
    task?: Task | null;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: TaskFormValues) => Promise<void>;
};

export function TaskForm({ task, error, onClose, onSubmit }: TaskFormProps) {
    const isEdit = Boolean(task);

    const [name, setName] = useState(task?.taskName ?? '');
    const [description, setDescription] = useState(task?.taskDescription ?? '');
    const [status, setStatus] = useState<TaskStatus>(task?.taskStatus ?? 'to_do');
    const [priority, setPriority] = useState<TaskPriority>(task?.taskPriority ?? 'low');
    const [dueDate, setDueDate] = useState(task?.taskDueDate ?? '');
    const [nameError, setNameError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationError = validateProjectName(name);
        if (validationError) {
            setNameError(validationError);
            return;
        }

        startTransition(async () => {
            await onSubmit({
                taskName: name.trim(),
                taskDescription: description.trim() || undefined,
                taskStatus: status,
                taskPriority: priority,
                taskDueDate: dueDate || undefined,
            });
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-5">
            <div className="flex flex-col gap-1.5">
                <label htmlFor="task-name" className="text-sm font-medium">
                    Name <span className="text-red-700">*</span>
                </label>
                <input
                    id="task-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                        setName(event.target.value);
                        if (nameError) setNameError(null);
                    }}
                    maxLength={NAME_MAX}
                    autoComplete="off"
                    placeholder="Design the landing page"
                    aria-invalid={Boolean(nameError)}
                    aria-describedby={nameError ? 'task-name-error' : undefined}
                    className={`h-10 rounded-lg border px-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:ring-2 ${
                        nameError
                            ? 'border-red-600 focus:ring-red-100'
                            : 'border-zinc-300 focus:border-teal-700 focus:ring-teal-100'
                    }`}
                />
                {nameError && (
                    <p id="task-name-error" className="text-sm text-red-700">
                        {nameError}
                    </p>
                )}
            </div>

            <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between">
                    <label htmlFor="task-description" className="text-sm font-medium">
                        Description <span className="font-normal text-zinc-500">(optional)</span>
                    </label>
                    <span className="text-xs text-zinc-500">
                        {description.length} / {DESCRIPTION_MAX}
                    </span>
                </div>
                <textarea
                    id="task-description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    maxLength={DESCRIPTION_MAX}
                    rows={3}
                    placeholder="What needs to be done?"
                    className="resize-y rounded-lg border border-zinc-300 px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                />
            </div>

            <RadioGroup
                legend="Status"
                name="task-status"
                options={statusOptions}
                value={status}
                onChange={setStatus}
            />

            <RadioGroup
                legend="Priority"
                name="task-priority"
                options={priorityOptions}
                value={priority}
                onChange={setPriority}
            />

            <div className="flex flex-col gap-1.5">
                <label htmlFor="task-due-date" className="text-sm font-medium">
                    Due date <span className="font-normal text-zinc-500">(optional)</span>
                </label>
                <input
                    id="task-due-date"
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                    className="h-10 rounded-lg border border-zinc-300 px-3 text-sm outline-none transition-colors focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                />
            </div>

            {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                    {error}
                </p>
            )}
            <div className="flex justify-end gap-2 border-t border-zinc-100 pt-4">
                <Button variant="secondary" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" disabled={isPending}>
                    {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create task'}
                </Button>
            </div>
        </form>
    );
}

type RadioGroupProps<T extends string> = {
    legend: string;
    name: string;
    options: { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
};

function RadioGroup<T extends string>({ legend, name, options, value, onChange }: RadioGroupProps<T>) {
    return (
        <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-medium">{legend}</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={`flex h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition-colors ${
                            value === option.value
                                ? 'border-teal-700 bg-teal-50 text-teal-900'
                                : 'border-zinc-300 hover:bg-zinc-50'
                        }`}
                    >
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                            className="accent-teal-800"
                        />
                        {option.label}
                    </label>
                ))}
            </div>
        </fieldset>
    );
}
