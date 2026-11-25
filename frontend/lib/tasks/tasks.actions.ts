'use server';

import { run, type ActionResult } from '@/lib/common/action-result';
import { createTask, deleteTask, updateTask } from '@/lib/tasks/tasks.service';
import type { TaskFormValues, TaskInput } from '@/types/tasks';

function toInput(values: TaskFormValues): TaskInput {
    return {
        taskName: values.taskName,
        taskDescription: values.taskDescription ?? null,
        taskStatus: values.taskStatus,
        taskPriority: values.taskPriority,
        taskDueDate: values.taskDueDate ?? null,
    };
}

export async function createTaskAction(projectId: number, v: TaskFormValues): Promise<ActionResult> {
    return run(() => createTask(projectId, toInput(v)));
}

export async function updateTaskAction(id: number, v: TaskFormValues): Promise<ActionResult> {
    return run(() => updateTask(id, toInput(v)));
}

export async function deleteTaskAction(id: number): Promise<ActionResult> {
    return run(() => deleteTask(id));
}
