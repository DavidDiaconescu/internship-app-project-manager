import { deleteResource, getJson, sendJson } from '@/lib/common/api';
import type { ProjectComment } from '@/types/comments';

export function listComments(projectId: number): Promise<ProjectComment[]> {
    return getJson(`/projects/${projectId}/comments`);
}

export function createComment(projectId: number, commentContent: string): Promise<ProjectComment> {
    return sendJson(`/projects/${projectId}/comments`, 'POST', { commentContent });
}

export function updateComment(commentId: number, commentContent: string): Promise<ProjectComment> {
    return sendJson(`/comments/${commentId}`, 'PATCH', { commentContent });
}

export function setCommentResolution(commentId: number, isResolved: boolean): Promise<ProjectComment> {
    return sendJson(`/comments/${commentId}/resolution`, 'PUT', { isResolved });
}

export function deleteComment(commentId: number): Promise<void> {
    return deleteResource(`/comments/${commentId}`);
}
