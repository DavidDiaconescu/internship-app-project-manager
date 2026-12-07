import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectComment } from '../entities/project-comment.entity.js';

@Injectable()
export class CommentRepo {
  constructor(
    @InjectRepository(ProjectComment)
    private readonly repository: Repository<ProjectComment>,
  ) {}

  async create(
    projectId: number,
    authorId: number,
    commentContent: string,
  ): Promise<number> {
    const comment = this.repository.create({
      projectId,
      authorId,
      commentContent,
    });
    const saved = await this.repository.save(comment);
    return saved.commentId;
  }

  findAll(projectId: number): Promise<ProjectComment[]> {
    return this.repository.find({
      where: { projectId },
      relations: { author: true, resolvedBy: true },
      order: { createdAt: 'ASC', commentId: 'ASC' },
    });
  }

  findOne(id: number): Promise<ProjectComment | null> {
    return this.repository.findOne({
      where: { commentId: id },
      relations: { author: true, resolvedBy: true },
    });
  }

  async update(id: number, changes: Partial<ProjectComment>): Promise<void> {
    await this.repository.update(id, changes);
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
