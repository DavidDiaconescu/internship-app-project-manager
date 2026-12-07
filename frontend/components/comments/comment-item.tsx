import { CheckCircle2, Pencil, RotateCcw, Trash2 } from 'lucide-react';
import { Avatar } from '@/components/common/avatar';
import { Badge } from '@/components/common/badge';
import { IconButton } from '@/components/common/icon-button';
import { Button } from '@/components/common/button';
import { CommentForm } from '@/components/comments/comment-form';
import type { ActionResult } from '@/lib/common/action-result';
import { formatDateTime, getDateTimeParts } from '@/lib/common/format-date';
import type { ProjectComment } from '@/types/comments';

type CommentItemProps = {
    comment: ProjectComment;
    isEditing: boolean;
    isModifyAllowed: boolean;
    isResolveAllowed: boolean;
    isResolving: boolean;
    isBusy: boolean;
    onStartEdit: (comment: ProjectComment) => void;
    onCancelEdit: () => void;
    onSave: (content: string) => Promise<ActionResult>;
    onSaved: () => void;
    onToggleResolved: (comment: ProjectComment) => void;
    onDelete: (comment: ProjectComment) => void;
};

export function CommentItem({
    comment,
    isEditing,
    isModifyAllowed,
    isResolveAllowed,
    isResolving,
    isBusy,
    onStartEdit,
    onCancelEdit,
    onSave,
    onSaved,
    onToggleResolved,
    onDelete,
}: CommentItemProps) {
    const isResolved = comment.resolvedAt !== null;
    const authorName = comment.author.userName;

    return (
        <article
            className={`flex gap-3 rounded-lg border p-3 ${
                isResolved ? 'border-emerald-200 bg-emerald-50/40' : 'border-zinc-200 bg-white'
            }`}
        >
            <Avatar user={comment.author} />

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-semibold text-zinc-900">{authorName}</span>
                    <time dateTime={comment.createdAt} className="text-xs text-zinc-500">
                        {formatDateTime(comment.createdAt)}
                    </time>
                    {comment.editedAt && <span className="text-xs text-zinc-500">(edited)</span>}
                    {isResolved && (
                        <Badge className="bg-emerald-50 text-emerald-800">
                            <CheckCircle2 size={14} aria-hidden="true" />
                            Resolved
                        </Badge>
                    )}
                </div>

                {isEditing ? (
                    <div className="mt-2">
                        <CommentForm
                            id={`edit-comment-${comment.commentId}`}
                            label="Edit comment"
                            initialContent={comment.commentContent}
                            submitLabel="Save"
                            pendingLabel="Saving…"
                            onSubmit={onSave}
                            onSuccess={onSaved}
                            onCancel={onCancelEdit}
                        />
                    </div>
                ) : (
                    <p
                        className={`mt-1 text-sm break-words whitespace-pre-line ${
                            isResolved ? 'text-zinc-500' : 'text-zinc-800'
                        }`}
                    >
                        {comment.commentContent}
                    </p>
                )}

                {comment.resolvedAt && <ResolvedNote comment={comment} resolvedAt={comment.resolvedAt} />}
            </div>

            {!isEditing && (isResolveAllowed || isModifyAllowed) && (
                <div className="flex shrink-0 items-start gap-1">
                    {isResolveAllowed && (
                        <Button
                            variant={isResolved ? 'outline' : 'primary'}
                            size="sm"
                            onClick={() => onToggleResolved(comment)}
                            disabled={isBusy}
                            aria-busy={isResolving}
                            className="mt-0.5"
                        >
                            {isResolved ? (
                                <RotateCcw size={14} aria-hidden="true" />
                            ) : (
                                <CheckCircle2 size={14} aria-hidden="true" />
                            )}
                            {isResolving ? 'Saving…' : isResolved ? 'Unsolve' : 'Solve'}
                        </Button>
                    )}
                    {isModifyAllowed && (
                        <>
                            <IconButton
                                icon={Pencil}
                                label={`Edit comment by ${authorName}`}
                                onClick={() => onStartEdit(comment)}
                            />
                            <IconButton
                                icon={Trash2}
                                label={`Delete comment by ${authorName}`}
                                onClick={() => onDelete(comment)}
                                variant="danger"
                            />
                        </>
                    )}
                </div>
            )}
        </article>
    );
}

type ResolvedNoteProps = {
    comment: ProjectComment;
    resolvedAt: string;
};

function ResolvedNote({ comment, resolvedAt }: ResolvedNoteProps) {
    const { date, time } = getDateTimeParts(resolvedAt);

    return (
        <p className="mt-2 text-xs text-emerald-800">
            Solved by {comment.resolvedBy?.userName ?? 'a deleted user'}{' '}
            <time dateTime={resolvedAt}>
                at {time} on {date}
            </time>
        </p>
    );
}
