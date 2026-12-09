import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { WorkSession } from '../entities/work-session.entity.js';

@Injectable()
export class WorkSessionRepo {
  constructor(
    @InjectRepository(WorkSession)
    private readonly repository: Repository<WorkSession>,
  ) {}

  async create(taskId: number, userId: number): Promise<number> {
    const saved = await this.repository.save(
      this.repository.create({ taskId, userId }),
    );
    return saved.sessionId;
  }

  findOne(id: number): Promise<WorkSession | null> {
    return this.repository.findOne({
      where: { sessionId: id },
      relations: { user: true, task: true },
    });
  }

  findActiveByUser(userId: number): Promise<WorkSession | null> {
    return this.repository.findOne({
      where: { userId, endedAt: IsNull() },
      relations: { user: true, task: true },
    });
  }

  findAllByTask(taskId: number): Promise<WorkSession[]> {
    return this.repository.find({
      where: { taskId },
      relations: { user: true },
      order: { startedAt: 'DESC', sessionId: 'DESC' },
    });
  }

  async stop(id: number, endedAt: Date, note: string | null): Promise<void> {
    await this.repository.update(id, { endedAt, note });
  }
}
