import { UserSummary } from '../../members/types/member.types.js';

export type CommentUser = Pick<UserSummary, 'userId' | 'userName'>;

export type CommentResponse = {
  commentId: number;
  projectId: number;
  commentContent: string;
  author: CommentUser;
  createdAt: Date;
  editedAt: Date | null;
  resolvedBy: CommentUser | null;
  resolvedAt: Date | null;
};
