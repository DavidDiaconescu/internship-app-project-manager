import { deleteResource, getJson, sendJson } from '@/lib/common/api';
import type { TaskComment } from '@/types/comments';

export function listComments(taskId: number): Promise<TaskComment[]> {
    return getJson(`/tasks/${taskId}/comments`);
}

export function createComment(taskId: number, commentContent: string): Promise<TaskComment> {
    return sendJson(`/tasks/${taskId}/comments`, 'POST', { commentContent });
}

export function updateComment(commentId: number, commentContent: string): Promise<TaskComment> {
    return sendJson(`/comments/${commentId}`, 'PATCH', { commentContent });
}

export function setCommentResolution(commentId: number, isResolved: boolean): Promise<TaskComment> {
    return sendJson(`/comments/${commentId}/resolution`, 'PUT', { isResolved });
}

export function deleteComment(commentId: number): Promise<void> {
    return deleteResource(`/comments/${commentId}`);
}
