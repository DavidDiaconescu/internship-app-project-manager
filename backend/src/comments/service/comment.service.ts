import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CommentRepo } from '../repository/comment.repository.js';
import { TaskComment } from '../entities/task-comment.entity.js';
import { CommentContentDto } from '../dto/comment-content.dto.js';
import { SetCommentResolutionDto } from '../dto/set-comment-resolution.dto.js';
import type { CommentResponse, CommentUser } from '../types/comment.types.js';
import { TaskService } from '../../tasks/service/task.service.js';
import { ProjectAccessService } from '../../members/service/project-access.service.js';
import { MemberRole } from '../../members/entities/member-role.enum.js';
import type { ProjectAccess } from '../../members/types/member.types.js';
import { User } from '../../users/entities/user.entity.js';

@Injectable()
export class CommentService {
  constructor(
    private readonly commentRepo: CommentRepo,
    private readonly taskService: TaskService,
    private readonly projectAccess: ProjectAccessService,
  ) {}

  async findAll(taskId: number, userId: number): Promise<CommentResponse[]> {
    await this.taskService.findWithAccess(taskId, userId);
    const comments = await this.commentRepo.findAll(taskId);
    return comments.map(toCommentResponse);
  }

  async create(
    taskId: number,
    dto: CommentContentDto,
    userId: number,
  ): Promise<CommentResponse> {
    const { project } = await this.taskService.findWithAccess(taskId, userId);
    this.projectAccess.assertActive(project, 'Comments');
    const id = await this.commentRepo.create(
      taskId,
      userId,
      dto.commentContent,
    );
    return this.findResponse(id);
  }

  async update(
    id: number,
    dto: CommentContentDto,
    userId: number,
  ): Promise<CommentResponse> {
    const { comment, role, project } = await this.findWithAccess(id, userId);
    this.assertCanModify(comment, role, userId);
    this.projectAccess.assertActive(project, 'Comments');
    await this.commentRepo.update(id, {
      commentContent: dto.commentContent,
      editedAt: new Date(),
    });
    return this.findResponse(id);
  }

  async setResolution(
    id: number,
    dto: SetCommentResolutionDto,
    userId: number,
  ): Promise<CommentResponse> {
    const { comment, project } = await this.findWithAccess(id, userId);
    this.projectAccess.assertActive(project, 'Comments');

    const isResolved = comment.resolvedAt !== null;
    if (dto.isResolved !== isResolved) {
      await this.commentRepo.update(
        id,
        dto.isResolved
          ? { resolvedById: userId, resolvedAt: new Date() }
          : { resolvedById: null, resolvedAt: null },
      );
    }
    return this.findResponse(id);
  }

  async remove(id: number, userId: number): Promise<void> {
    const { comment, role, project } = await this.findWithAccess(id, userId);
    this.assertCanModify(comment, role, userId);
    this.projectAccess.assertActive(project, 'Comments');
    await this.commentRepo.remove(id);
  }

  private async findWithAccess(
    id: number,
    userId: number,
  ): Promise<ProjectAccess & { comment: TaskComment }> {
    const notFoundMessage = `Comment with id ${id} not found`;
    const comment = await this.commentRepo.findOne(id);
    if (!comment) {
      throw new NotFoundException(notFoundMessage);
    }
    const { role, project } = await this.projectAccess.requireResourceAccess(
      comment.task,
      userId,
      notFoundMessage,
    );
    return { comment, role, project };
  }

  private async findResponse(id: number): Promise<CommentResponse> {
    const comment = await this.commentRepo.findOne(id);
    if (!comment) {
      throw new NotFoundException(`Comment with id ${id} not found`);
    }
    return toCommentResponse(comment);
  }

  private assertCanModify(
    comment: TaskComment,
    role: MemberRole,
    userId: number,
  ): void {
    if (role !== MemberRole.OWNER && comment.authorId !== userId) {
      throw new ForbiddenException(
        'Only the author or the project owner can change this comment',
      );
    }
  }
}

function toCommentUser(user: User): CommentUser {
  return { userId: user.userId, userName: user.userName };
}

function toCommentResponse(comment: TaskComment): CommentResponse {
  return {
    commentId: comment.commentId,
    taskId: comment.taskId,
    commentContent: comment.commentContent,
    author: toCommentUser(comment.author),
    createdAt: comment.createdAt,
    editedAt: comment.editedAt,
    resolvedBy: comment.resolvedBy ? toCommentUser(comment.resolvedBy) : null,
    resolvedAt: comment.resolvedAt,
  };
}
