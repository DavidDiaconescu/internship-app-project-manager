import { deleteResource, getJson, sendJson } from '@/lib/common/api';
import type { UserSummary } from '@/types/auth';
import type { ProjectMember } from '@/types/members';

export function listMembers(projectId: number): Promise<ProjectMember[]> {
    return getJson(`/projects/${projectId}/members`);
}

export function listCandidates(projectId: number): Promise<UserSummary[]> {
    return getJson(`/projects/${projectId}/members/candidates`);
}

export function addMember(projectId: number, userId: number): Promise<ProjectMember> {
    return sendJson(`/projects/${projectId}/members`, 'POST', { userId });
}

export function removeMember(projectId: number, userId: number): Promise<void> {
    return deleteResource(`/projects/${projectId}/members/${userId}`);
}
