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

  // example: GET /projects/3/comments
  @Get('projects/:projectId/comments')
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<CommentResponse[]> {
    return this.commentService.findAll(projectId, currentUserId);
  }

  // example: POST /projects/3/comments
  @Post('projects/:projectId/comments')
  create(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() commentContentDto: CommentContentDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<CommentResponse> {
    return this.commentService.create(
      projectId,
      commentContentDto,
      currentUserId,
    );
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
