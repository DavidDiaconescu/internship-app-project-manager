import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectComment } from './entities/project-comment.entity.js';
import { CommentRepo } from './repository/comment.repository.js';
import { CommentService } from './service/comment.service.js';
import { CommentController } from './controller/comment.controller.js';
import { MemberModule } from '../members/member.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectComment]), MemberModule],
  controllers: [CommentController],
  providers: [CommentService, CommentRepo],
})
export class CommentModule {}
