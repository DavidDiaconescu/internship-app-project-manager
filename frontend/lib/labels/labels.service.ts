import { request } from '@/lib/common/api';
import type { Label, LabelFormValues } from '@/types/labels';

export async function listLabels(projectId: number): Promise<Label[]> {
    const response = await request(`/projects/${projectId}/labels`);
    return response.json();
}

export async function createLabel(projectId: number, input: LabelFormValues): Promise<Label> {
    const response = await request(`/projects/${projectId}/labels`, {
        method: 'POST',
        body: JSON.stringify(input),
    });
    return response.json();
}

export async function updateLabel(id: number, input: LabelFormValues): Promise<Label> {
    const response = await request(`/labels/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(input),
    });
    return response.json();
}

export async function deleteLabel(id: number): Promise<void> {
    await request(`/labels/${id}`, { method: 'DELETE' });
}
