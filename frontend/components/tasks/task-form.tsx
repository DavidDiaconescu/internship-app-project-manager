'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { DateField } from '@/components/common/form/date-field';
import { FormActions } from '@/components/common/form/form-actions';
import { RadioGroup } from '@/components/common/form/radio-group';
import { TextField } from '@/components/common/form/text-field';
import { TextareaField } from '@/components/common/form/textarea-field';
import { ErrorMessage } from '@/components/common/error-message';
import { LabelPicker } from '@/components/labels/label-picker';
import { useNameField } from '@/hooks/common/use-name-field';
import { haveSameIds } from '@/lib/common/ids';
import { toOptions } from '@/lib/common/to-options';
import { DESCRIPTION_MAX, NAME_MAX } from '@/lib/common/validation';
import { isTaskDone } from '@/lib/tasks/task-status';
import {
    DEFAULT_TASK_PRIORITY,
    DEFAULT_TASK_STATUS,
    TASK_PRIORITIES,
    TASK_PRIORITY_LABELS,
    TASK_STATUSES,
    TASK_STATUS_LABELS,
    type Task,
    type TaskFormValues,
    type TaskPriority,
    type TaskStatus,
} from '@/types/tasks';
import type { CreateLabelResult } from '@/lib/labels/labels.actions';
import type { Label, LabelFormValues } from '@/types/labels';
import type { ProjectPermissions } from '@/types/projects';

const statusOptions = toOptions(TASK_STATUSES, TASK_STATUS_LABELS);
const priorityOptions = toOptions(TASK_PRIORITIES, TASK_PRIORITY_LABELS);

type TaskFormProps = {
    task?: Task | null;
    projectLabels: Label[];
    onCreateLabel: (values: LabelFormValues) => Promise<CreateLabelResult>;
    permissions: ProjectPermissions;
    error: string | null;
    onClose: () => void;
    onSubmit: (values: TaskFormValues) => Promise<void>;
};

export function TaskForm({ task, projectLabels, onCreateLabel, permissions, error, onClose, onSubmit }: TaskFormProps) {
    const isEdit = Boolean(task);
    const isStatusLocked = Boolean(task && isTaskDone(task.taskStatus)) && !permissions.isDoneTaskReopenAllowed;

    const nameField = useNameField(task?.taskName ?? '');
    const [description, setDescription] = useState(task?.taskDescription ?? '');
    const [status, setStatus] = useState<TaskStatus>(task?.taskStatus ?? DEFAULT_TASK_STATUS);
    const [priority, setPriority] = useState<TaskPriority>(task?.taskPriority ?? DEFAULT_TASK_PRIORITY);
    const [dueDate, setDueDate] = useState(task?.taskDueDate ?? '');
    const initialLabelIds = task?.labels.map((label) => label.labelId) ?? [];
    const [labelIds, setLabelIds] = useState<number[]>(initialLabelIds);
    const [isPending, startTransition] = useTransition();

    function handleStatusChange(next: TaskStatus) {
        setStatus(next);
        if (!isEdit && isTaskDone(next)) setLabelIds([]);
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!nameField.validate()) return;

        startTransition(async () => {
            await onSubmit({
                taskName: nameField.name.trim(),
                taskDescription: description.trim() || undefined,
                taskStatus: status,
                taskPriority: priority,
                taskDueDate: dueDate || undefined,
                labelIds: haveSameIds(labelIds, initialLabelIds) ? undefined : labelIds,
            });
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-5">
            <TextField
                id="task-name"
                label="Name"
                required
                value={nameField.name}
                onChange={nameField.handleNameChange}
                maxLength={NAME_MAX}
                placeholder="Design the landing page"
                error={nameField.nameError}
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
                onChange={handleStatusChange}
                isDisabled={isStatusLocked}
                hint={isStatusLocked ? 'Only the project owner can change the status of a done task.' : undefined}
            />
            <RadioGroup
                legend="Priority"
                name="task-priority"
                options={priorityOptions}
                value={priority}
                onChange={setPriority}
            />
            <DateField id="task-due-date" label="Due date" value={dueDate} onChange={setDueDate} />
            <LabelPicker
                labels={projectLabels}
                value={labelIds}
                onChange={setLabelIds}
                onCreateLabel={onCreateLabel}
                isCreateAllowed={permissions.isLabelManageAllowed}
                isDisabled={isTaskDone(status)}
            />
            <ErrorMessage message={error} />
            <FormActions
                submitLabel={isEdit ? 'Save changes' : 'Create task'}
                isPending={isPending}
                onCancel={onClose}
            />
        </form>
    );
}
