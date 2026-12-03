import { deleteResource, getJson, sendJson } from '@/lib/common/api';
import type { Label, LabelFormValues } from '@/types/labels';

export function listLabels(projectId: number): Promise<Label[]> {
    return getJson(`/projects/${projectId}/labels`);
}

export function createLabel(projectId: number, input: LabelFormValues): Promise<Label> {
    return sendJson(`/projects/${projectId}/labels`, 'POST', input);
}

export function updateLabel(id: number, input: LabelFormValues): Promise<Label> {
    return sendJson(`/labels/${id}`, 'PATCH', input);
}

export function deleteLabel(id: number): Promise<void> {
    return deleteResource(`/labels/${id}`);
}
