import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  FindOptionsOrder,
  FindOptionsWhere,
  ILike,
  In,
  Repository,
} from 'typeorm';
import { Task } from '../entities/task.entity.js';
import { TaskStatusChange } from '../entities/task-status-change.entity.js';
import type { StatusTracking } from '../types/task-status.types.js';
import type { Label } from '../../labels/entities/label.entity.js';
import type { FindTasksOptions } from '../types/task-query.types.js';
import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  MAX_LIMIT,
  MIN_LIMIT,
  MIN_PAGE,
} from '../../common/constants/pagination.constants.js';
import { withoutUndefined } from '../../common/database/without-undefined.js';

export interface PaginatedTasks {
  items: Task[];
  total: number;
  page: number;
  limit: number;
}

@Injectable()
export class TaskRepo {
  constructor(
    @InjectRepository(Task)
    private readonly repository: Repository<Task>,
  ) {}

  create(
    projectId: number,
    data: Partial<Task>,
    labelIds: number[],
    tracking: StatusTracking,
  ): Promise<Task> {
    return this.repository.manager.transaction(async (manager) => {
      const task = await manager.save(
        manager.create(Task, {
          ...data,
          ...tracking.timestamps,
          projectId,
          labels: labelIds.map((labelId) => ({ labelId })),
        }),
      );
      await manager.insert(TaskStatusChange, {
        ...tracking.change,
        taskId: task.taskId,
      });
      return task;
    });
  }

  async findAll(options: FindTasksOptions = {}): Promise<PaginatedTasks> {
    const {
      projectId,
      search,
      status,
      labelIds,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = options;

    // safety net: TasksQueryDto already validates page and limit
    const page = Math.max(MIN_PAGE, Math.floor(options.page ?? DEFAULT_PAGE));
    const limit = Math.min(
      MAX_LIMIT,
      Math.max(MIN_LIMIT, Math.floor(options.limit ?? DEFAULT_LIMIT)),
    );

    const where: FindOptionsWhere<Task> = {};

    if (projectId !== undefined) {
      where.projectId = projectId;
    }

    const term = search?.trim();
    if (term) {
      where.taskName = ILike(`%${term.replace(/[\\%_]/g, '\\$&')}%`);
    }

    if (status) {
      where.taskStatus = status;
    }

    if (labelIds?.length) {
      const labeledTasks = await this.repository.find({
        select: { taskId: true },
        where: { projectId, labels: { labelId: In(labelIds) } },
      });

      if (labeledTasks.length === 0) {
        return { items: [], total: 0, page, limit };
      }

      where.taskId = In(labeledTasks.map((task) => task.taskId));
    }

    const order: FindOptionsOrder<Task> =
      sortBy === 'taskName'
        ? { taskName: sortOrder, taskId: sortOrder }
        : { createdAt: sortOrder, taskId: sortOrder };

    const [items, total] = await this.repository.findAndCount({
      where,
      relations: { labels: true },
      order,
      skip: (page - 1) * limit,
      take: limit,
    });

    return { items, total, page, limit };
  }

  findOne(id: number): Promise<Task | null> {
    return this.repository.findOne({
      where: { taskId: id },
      relations: { labels: true },
    });
  }

  async update(
    id: number,
    data: Partial<Task>,
    tracking?: StatusTracking,
  ): Promise<void> {
    const changes = { ...withoutUndefined(data), ...tracking?.timestamps };

    await this.repository.manager.transaction(async (manager) => {
      if (Object.keys(changes).length > 0) {
        await manager.update(Task, id, changes);
      }
      if (tracking) {
        await manager.insert(TaskStatusChange, {
          ...tracking.change,
          taskId: id,
        });
      }
    });
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }

  async setLabels(taskId: number, labelIds: number[]): Promise<void> {
    await this.repository.manager.transaction(async (manager) => {
      const relation = manager
        .createQueryBuilder()
        .relation(Task, 'labels')
        .of(taskId);

      const current = await relation.loadMany<Label>();
      const currentIds = current.map((label) => label.labelId);

      await relation.addAndRemove(
        labelIds.filter((id) => !currentIds.includes(id)),
        currentIds.filter((id) => !labelIds.includes(id)),
      );
    });
  }
}
