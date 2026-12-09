'use client';

import { useId, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { ErrorMessage } from '@/components/common/error-message';
import { CommentForm } from '@/components/comments/comment-form';
import { CommentItem } from '@/components/comments/comment-item';
import { useCurrentUser } from '@/hooks/auth/use-current-user';
import { useActionSubmit } from '@/hooks/common/use-action-submit';
import { useEntityDialogs } from '@/hooks/common/use-entity-dialogs';
import {
    createCommentAction,
    deleteCommentAction,
    setCommentResolutionAction,
    updateCommentAction,
} from '@/lib/comments/comments.actions';
import { canModifyComment } from '@/lib/projects/project-permissions';
import type { ProjectComment } from '@/types/comments';
import type { ProjectPermissions } from '@/types/projects';

type ProjectCommentsProps = {
    projectId: number;
    comments: ProjectComment[];
    permissions: ProjectPermissions;
    projectStatusLabel: string;
};

export function ProjectComments({ projectId, comments, permissions, projectStatusLabel }: ProjectCommentsProps) {
    const titleId = useId();
    const currentUser = useCurrentUser();
    const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
    const resolution = useActionSubmit((comment: ProjectComment) =>
        setCommentResolutionAction(comment.commentId, comment.resolvedAt === null),
    );
    const deletion = useEntityDialogs<ProjectComment>();
    const error = resolution.serverError ?? deletion.deleteError;

    function toggleResolved(comment: ProjectComment) {
        deletion.clearDeleteError();
        resolution.submit(comment);
    }

    function requestDelete(comment: ProjectComment) {
        resolution.clearError();
        deletion.requestDelete(comment);
    }

    function confirmDelete() {
        deletion.confirmDelete((comment) => deleteCommentAction(comment.commentId));
    }

    return (
        <section aria-labelledby={titleId} className="mt-4 border-t border-zinc-100 pt-4">
            <h3 id={titleId} className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-900">
                <MessageSquare size={16} aria-hidden="true" className="text-teal-800" />
                Comments <span className="font-normal text-zinc-500">({comments.length})</span>
            </h3>

            <ErrorMessage message={error} className="mb-3" />

            {comments.length === 0 ? (
                <p className="text-sm text-zinc-500">
                    {permissions.isCommentWriteAllowed ? 'No comments yet. Start the discussion.' : 'No comments yet.'}
                </p>
            ) : (
                <ul className="flex flex-col gap-2" aria-label="Comments">
                    {comments.map((comment) => (
                        <li key={comment.commentId}>
                            <CommentItem
                                comment={comment}
                                isEditing={editingCommentId === comment.commentId}
                                isModifyAllowed={canModifyComment(comment, currentUser.userId, permissions)}
                                isResolveAllowed={permissions.isCommentWriteAllowed}
                                isResolving={resolution.pendingValues?.commentId === comment.commentId}
                                isBusy={resolution.isPending}
                                onStartEdit={(item) => setEditingCommentId(item.commentId)}
                                onCancelEdit={() => setEditingCommentId(null)}
                                onSave={(content) => updateCommentAction(comment.commentId, content)}
                                onSaved={() => setEditingCommentId(null)}
                                onToggleResolved={toggleResolved}
                                onDelete={requestDelete}
                            />
                        </li>
                    ))}
                </ul>
            )}

            <div className="mt-4">
                {permissions.isCommentWriteAllowed ? (
                    <CommentForm
                        id={`new-comment-${projectId}`}
                        label="Add a comment"
                        submitLabel="Comment"
                        pendingLabel="Posting…"
                        onSubmit={(content) => createCommentAction(projectId, content)}
                    />
                ) : (
                    <p className="rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-600">
                        This project is {projectStatusLabel.toLowerCase()}. Comments are read-only.
                    </p>
                )}
            </div>

            <ConfirmDialog
                isOpen={deletion.itemToDelete !== null}
                title="Delete comment"
                message="Delete this comment? This cannot be undone."
                isPending={deletion.isDeleting}
                onConfirm={confirmDelete}
                onCancel={deletion.cancelDelete}
            />
        </section>
    );
}
