import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { CommentService } from '../service/comment.service.js';
import { CommentContentDto } from '../dto/comment-content.dto.js';
import { SetCommentResolutionDto } from '../dto/set-comment-resolution.dto.js';
import type { CommentResponse } from '../types/comment.types.js';
import { CurrentUserId } from '../../auth/decorators/current-user-id.decorator.js';

@Controller()
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  // example: GET /tasks/12/comments
  @Get('tasks/:taskId/comments')
  findAll(
    @Param('taskId', ParseIntPipe) taskId: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<CommentResponse[]> {
    return this.commentService.findAll(taskId, currentUserId);
  }

  // example: POST /tasks/12/comments
  @Post('tasks/:taskId/comments')
  create(
    @Param('taskId', ParseIntPipe) taskId: number,
    @Body() commentContentDto: CommentContentDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<CommentResponse> {
    return this.commentService.create(taskId, commentContentDto, currentUserId);
  }

  // example: PATCH /comments/4
  @Patch('comments/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() commentContentDto: CommentContentDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<CommentResponse> {
    return this.commentService.update(id, commentContentDto, currentUserId);
  }

  // example: PUT /comments/4/resolution
  @Put('comments/:id/resolution')
  setResolution(
    @Param('id', ParseIntPipe) id: number,
    @Body() setCommentResolutionDto: SetCommentResolutionDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<CommentResponse> {
    return this.commentService.setResolution(
      id,
      setCommentResolutionDto,
      currentUserId,
    );
  }

  // example: DELETE /comments/4
  @Delete('comments/:id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<void> {
    return this.commentService.remove(id, currentUserId);
  }
}
