import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskComment } from '../entities/task-comment.entity.js';

@Injectable()
export class CommentRepo {
  constructor(
    @InjectRepository(TaskComment)
    private readonly repository: Repository<TaskComment>,
  ) {}

  async create(
    taskId: number,
    authorId: number,
    commentContent: string,
  ): Promise<number> {
    const comment = this.repository.create({
      taskId,
      authorId,
      commentContent,
    });
    const saved = await this.repository.save(comment);
    return saved.commentId;
  }

  findAll(taskId: number): Promise<TaskComment[]> {
    return this.repository.find({
      where: { taskId },
      relations: { author: true, resolvedBy: true },
      order: { createdAt: 'ASC', commentId: 'ASC' },
    });
  }

  findOne(id: number): Promise<TaskComment | null> {
    return this.repository.findOne({
      where: { commentId: id },
      relations: { author: true, resolvedBy: true, task: true },
    });
  }

  async update(id: number, changes: Partial<TaskComment>): Promise<void> {
    await this.repository.update(id, changes);
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
