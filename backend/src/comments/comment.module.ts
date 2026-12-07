import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskComment } from './entities/task-comment.entity.js';
import { CommentRepo } from './repository/comment.repository.js';
import { CommentService } from './service/comment.service.js';
import { CommentController } from './controller/comment.controller.js';
import { TaskModule } from '../tasks/task.module.js';
import { MemberModule } from '../members/member.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([TaskComment]), TaskModule, MemberModule],
  controllers: [CommentController],
  providers: [CommentService, CommentRepo],
})
export class CommentModule {}
