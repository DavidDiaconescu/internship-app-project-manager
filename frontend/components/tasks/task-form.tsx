'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { DateField } from '@/components/common/form/date-field';
import { FormActions } from '@/components/common/form/form-actions';
import { RadioGroup } from '@/components/common/form/radio-group';
import { TextField } from '@/components/common/form/text-field';
import { TextareaField } from '@/components/common/form/textarea-field';
import { ErrorMessage } from '@/components/common/error-message';
import { DESCRIPTION_MAX, NAME_MAX, validateName } from '@/lib/common/validation';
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
            <TextField
                id="task-name"
                label="Name"
                required
                value={name}
                onChange={handleNameChange}
                maxLength={NAME_MAX}
                placeholder="Design the landing page"
                error={nameError}
            />
            <TextareaField
                id="task-description"
                label="Description"
                value={description}
                onChange={setDescription}
                maxLength={DESCRIPTION_MAX}
                rows={3}
                placeholder="What needs to be done?"
            />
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
            <DateField id="task-due-date" label="Due date" value={dueDate} onChange={setDueDate} />
            <ErrorMessage message={error} />
            <FormActions
                submitLabel={isEdit ? 'Save changes' : 'Create task'}
                isPending={isPending}
                onCancel={onClose}
            />
        </form>
    );
}
