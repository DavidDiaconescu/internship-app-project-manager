import type { UserSummary } from '@/types/auth';

export type CommentUser = Pick<UserSummary, 'userId' | 'userName'>;

export type TaskComment = {
    commentId: number;
    taskId: number;
    commentContent: string;
    author: CommentUser;
    createdAt: string;
    editedAt: string | null;
    resolvedBy: CommentUser | null;
    resolvedAt: string | null;
};
