import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, IsNull, Not, Repository } from 'typeorm';
import { Task } from '../../tasks/entities/task.entity.js';
import { TaskStatus } from '../../tasks/entities/task-status.enum.js';
import { TaskStatusChange } from '../../tasks/entities/task-status-change.entity.js';
import { WorkSession } from '../../work-sessions/entities/work-session.entity.js';

@Injectable()
export class AnalyticsRepo {
  constructor(
    @InjectRepository(Task)
    private readonly tasks: Repository<Task>,
    @InjectRepository(WorkSession)
    private readonly sessions: Repository<WorkSession>,
    @InjectRepository(TaskStatusChange)
    private readonly statusChanges: Repository<TaskStatusChange>,
  ) {}

  findTasks(projectIds: number[]): Promise<Task[]> {
    if (projectIds.length === 0) return Promise.resolve([]);
    return this.tasks.find({
      where: { projectId: In(projectIds) },
      relations: { labels: true },
    });
  }

  findFinishedSessions(
    projectIds: number[],
    userId?: number,
  ): Promise<WorkSession[]> {
    if (projectIds.length === 0) return Promise.resolve([]);
    return this.sessions.find({
      where: {
        endedAt: Not(IsNull()),
        task: { projectId: In(projectIds) },
        ...(userId !== undefined && { userId }),
      },
      relations: { task: true },
    });
  }

  findDoneChanges(projectIds: number[]): Promise<TaskStatusChange[]> {
    if (projectIds.length === 0) return Promise.resolve([]);
    return this.statusChanges.find({
      where: { toStatus: TaskStatus.DONE, task: { projectId: In(projectIds) } },
      order: { changedAt: 'ASC', statusChangeId: 'ASC' },
    });
  }

  async findTaskIdsMovedBy(
    userId: number,
    projectIds: number[],
  ): Promise<number[]> {
    if (projectIds.length === 0) return [];
    const changes = await this.statusChanges.find({
      where: {
        userId,
        fromStatus: Not(IsNull()),
        task: { projectId: In(projectIds) },
      },
      select: { taskId: true },
    });
    return changes.map((change) => change.taskId);
  }
}
