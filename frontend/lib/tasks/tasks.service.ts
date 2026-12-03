import { deleteResource, getJson, sendJson } from '@/lib/common/api';
import type { Paginated } from '@/types/common';
import type { CreateTaskInput, Task, TaskInput } from '@/types/tasks';

const TASKS_LIMIT = 100;
const LABEL_IDS_QUERY = 'labelIds';

export function listTasks(projectId: number, labelIds: number[] = []): Promise<Paginated<Task>> {
    const params = new URLSearchParams({ limit: String(TASKS_LIMIT) });
    if (labelIds.length > 0) params.set(LABEL_IDS_QUERY, labelIds.join(','));

    return getJson(`/projects/${projectId}/tasks?${params}`);
}

export function createTask(projectId: number, input: CreateTaskInput): Promise<Task> {
    return sendJson(`/projects/${projectId}/tasks`, 'POST', input);
}

export function updateTask(id: number, input: TaskInput): Promise<Task> {
    return sendJson(`/tasks/${id}`, 'PATCH', input);
}

export function deleteTask(id: number): Promise<void> {
    return deleteResource(`/tasks/${id}`);
}

export function setTaskLabels(id: number, labelIds: number[]): Promise<Task> {
    return sendJson(`/tasks/${id}/labels`, 'PUT', { labelIds });
}
