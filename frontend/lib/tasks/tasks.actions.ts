'use server';

import { run, type ActionResult } from '@/lib/common/action-result';
import { createTask, deleteTask, setTaskLabels, updateTask } from '@/lib/tasks/tasks.service';
import { isTaskDone } from '@/lib/tasks/task-status';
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
    return run(() => createTask(projectId, { ...toInput(v), labelIds: v.labelIds }));
}

export async function updateTaskAction(id: number, v: TaskFormValues): Promise<ActionResult> {
    return run(async () => {
        if (v.labelIds === undefined) {
            await updateTask(id, toInput(v));
            return;
        }

        if (isTaskDone(v.taskStatus)) {
            await setTaskLabels(id, v.labelIds);
            await updateTask(id, toInput(v));
        } else {
            await updateTask(id, toInput(v));
            await setTaskLabels(id, v.labelIds);
        }
    });
}

export async function deleteTaskAction(id: number): Promise<ActionResult> {
    return run(() => deleteTask(id));
}
