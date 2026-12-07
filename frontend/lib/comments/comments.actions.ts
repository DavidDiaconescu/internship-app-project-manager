'use server';

import { runWithIds, type ActionResult } from '@/lib/common/action-result';
import { createComment, deleteComment, setCommentResolution, updateComment } from '@/lib/comments/comments.service';

export async function createCommentAction(projectId: number, commentContent: string): Promise<ActionResult> {
    return runWithIds([projectId], () => createComment(projectId, commentContent));
}

export async function updateCommentAction(commentId: number, commentContent: string): Promise<ActionResult> {
    return runWithIds([commentId], () => updateComment(commentId, commentContent));
}

export async function setCommentResolutionAction(commentId: number, isResolved: boolean): Promise<ActionResult> {
    return runWithIds([commentId], () => setCommentResolution(commentId, isResolved));
}

export async function deleteCommentAction(commentId: number): Promise<ActionResult> {
    return runWithIds([commentId], () => deleteComment(commentId));
}
