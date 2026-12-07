'use client';

import { useId, useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { ErrorMessage } from '@/components/common/error-message';
import { IconButton } from '@/components/common/icon-button';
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
import { getCommentsPanelId } from '@/lib/tasks/task-comments-ids';
import type { TaskComment } from '@/types/comments';
import type { ProjectPermissions } from '@/types/projects';
import type { Task } from '@/types/tasks';

type TaskCommentsPanelProps = {
    task: Task;
    comments: TaskComment[];
    isLoading: boolean;
    permissions: ProjectPermissions;
    projectStatusLabel: string;
    onClose: () => void;
};

export function TaskCommentsPanel({
    task,
    comments,
    isLoading,
    permissions,
    projectStatusLabel,
    onClose,
}: TaskCommentsPanelProps) {
    const titleId = useId();
    const currentUser = useCurrentUser();
    const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
    const resolution = useActionSubmit((comment: TaskComment) =>
        setCommentResolutionAction(comment.commentId, comment.resolvedAt === null),
    );
    const deletion = useEntityDialogs<TaskComment>();
    const error = resolution.serverError ?? deletion.deleteError;

    function toggleResolved(comment: TaskComment) {
        deletion.clearDeleteError();
        resolution.submit(comment);
    }

    function requestDelete(comment: TaskComment) {
        resolution.clearError();
        deletion.requestDelete(comment);
    }

    function confirmDelete() {
        deletion.confirmDelete((comment) => deleteCommentAction(comment.commentId));
    }

    return (
        <section
            id={getCommentsPanelId(task.taskId)}
            aria-labelledby={titleId}
            className="mt-4 rounded-xl border border-teal-200 bg-teal-50/30 p-4"
        >
            <div className="mb-3 flex items-start justify-between gap-3">
                <h4 id={titleId} className="flex min-w-0 items-center gap-2 text-sm font-semibold text-zinc-900">
                    <MessageSquare size={16} aria-hidden="true" className="shrink-0 text-teal-800" />
                    <span className="truncate">
                        Comments · <span className="font-normal">{task.taskName}</span>
                    </span>
                </h4>
                <IconButton icon={X} label="Close comments" onClick={onClose} />
            </div>

            <ErrorMessage message={error} className="mb-3" />

            {isLoading ? (
                <p className="text-sm text-zinc-500" role="status">
                    Loading comments…
                </p>
            ) : comments.length === 0 ? (
                <p className="text-sm text-zinc-500">
                    {permissions.isCommentWriteAllowed ? 'No comments yet. Start the discussion.' : 'No comments yet.'}
                </p>
            ) : (
                <ul className="flex flex-col gap-2" aria-label={`Comments on ${task.taskName}`}>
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
                        id={`new-comment-${task.taskId}`}
                        label="Add a comment"
                        submitLabel="Comment"
                        pendingLabel="Posting…"
                        onSubmit={(content) => createCommentAction(task.taskId, content)}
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
