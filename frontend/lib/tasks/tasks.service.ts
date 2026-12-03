import { request } from '@/lib/common/api';
import type { CreateTaskInput, PaginatedTasks, Task, TaskInput } from '@/types/tasks';

const TASKS_LIMIT = 100;

export async function listTasks(projectId: number, labelIds: number[] = []): Promise<PaginatedTasks> {
    const params = new URLSearchParams({ limit: String(TASKS_LIMIT) });
    if (labelIds.length > 0) params.set('labelIds', labelIds.join(','));

    const response = await request(`/projects/${projectId}/tasks?${params}`);
    return response.json();
}

export async function createTask(projectId: number, input: CreateTaskInput): Promise<Task> {
    const response = await request(`/projects/${projectId}/tasks`, {
        method: 'POST',
        body: JSON.stringify(input),
    });
    return response.json();
}

export async function updateTask(id: number, input: TaskInput): Promise<Task> {
    const response = await request(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(input),
    });
    return response.json();
}

export async function deleteTask(id: number): Promise<void> {
    await request(`/tasks/${id}`, { method: 'DELETE' });
}

export async function setTaskLabels(id: number, labelIds: number[]): Promise<Task> {
    const response = await request(`/tasks/${id}/labels`, {
        method: 'PUT',
        body: JSON.stringify({ labelIds }),
    });
    return response.json();
}
