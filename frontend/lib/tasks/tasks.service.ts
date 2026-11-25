import { request } from '@/lib/common/api';
import type { PaginatedTasks, Task, TaskInput } from '@/types/tasks';

const TASKS_LIMIT = 100;

export async function listTasks(projectId: number): Promise<PaginatedTasks> {
    const response = await request(`/projects/${projectId}/tasks?limit=${TASKS_LIMIT}`);
    return response.json();
}

export async function createTask(projectId: number, input: TaskInput): Promise<Task> {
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
