import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsOrder, FindOptionsWhere, ILike, Repository } from 'typeorm';
import { Task } from '../entities/task.entity.js';
import type { FindTasksOptions } from '../types/task-query.types.js';
import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  MAX_LIMIT,
  MIN_LIMIT,
  MIN_PAGE,
} from '../../common/constants/pagination.constants.js';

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
  create(projectId: number, data: Partial<Task>): Promise<Task> {
    const task = this.repository.create({ ...data, projectId });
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
      where.taskName = ILike(`%${term.replace(/[\\%_]/g, '\\$&')}%`);
    }

    if (status) {
      where.taskStatus = status;
    }

    const order: FindOptionsOrder<Task> =
      sortBy === 'taskName'
        ? { taskName: sortOrder, taskId: sortOrder }
        : { createdAt: sortOrder, taskId: sortOrder };

    const [items, total] = await this.repository.findAndCount({
      where,
      order,
      skip: (page - 1) * limit,
      take: limit,
    });

    return { items, total, page, limit };
  }

  //find by id
  findOne(id: number): Promise<Task | null> {
    return this.repository.findOneBy({ taskId: id });
  }

  //update
  async update(id: number, data: Partial<Task>): Promise<Task | null> {
    const changes = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== undefined),
    ) as Partial<Task>;

    if (Object.keys(changes).length > 0) {
      await this.repository.update(id, changes);
    }

    return this.findOne(id);
  }

  //delete
  async remove(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
