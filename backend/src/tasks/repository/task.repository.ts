import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsOrder, FindOptionsWhere, ILike, Repository } from 'typeorm';
import { Task } from '../entities/task.entity.js';
import { TaskStatus } from '../entities/task-status.enum.js';
import type { SortOrder } from '../../projects/types/project-query.types.js';
import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  MAX_LIMIT,
  MIN_LIMIT,
  MIN_PAGE,
} from '../../projects/constants/pagination.constants.js';

export type TaskSortField = 'taskTitle' | 'createdAt';

export interface FindTasksOptions {
  projectId?: number;
  search?: string;
  status?: TaskStatus;
  sortBy?: TaskSortField;
  sortOrder?: SortOrder;
  page?: number;
  limit?: number;
}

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

  //create
  create(data: Partial<Task>): Promise<Task> {
    const task = this.repository.create(data);
    return this.repository.save(task);
  }

  //read
  async findAll(options: FindTasksOptions = {}): Promise<PaginatedTasks> {
    const {
      projectId,
      search,
      status,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = options;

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
      where.taskTitle = ILike(`%${term.replace(/[\\%_]/g, '\\$&')}%`);
    }

    if (status) {
      where.taskStatus = status;
    }

    const order: FindOptionsOrder<Task> =
      sortBy === 'taskTitle'
        ? { taskTitle: sortOrder, taskId: sortOrder }
        : { createdAt: sortOrder, taskId: sortOrder };

    const [items, total] = await this.repository.findAndCount({
      where,
      order,
      skip: (page - 1) * limit,
      take: limit,
    });

    return { items, total, page, limit };
  }
}
