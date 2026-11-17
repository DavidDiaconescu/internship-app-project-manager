import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '../entities/task.entity.js';
import { CreateTaskDto } from '../dto/create-task.dto.js';
import { UpdateTaskDto } from '../dto/update-task.dto.js';
import { PaginatedTasks, TaskRepo } from '../repository/task.repository.js';
import type { FindTasksOptions } from '../types/task-query.types.js';
import { ProjectService } from '../../projects/service/project.service.js';

@Injectable()
export class TaskService {
  constructor(
    private readonly taskRepo: TaskRepo,
    private readonly projectService: ProjectService,
  ) {}

  // create
  async create(projectId: number, dto: CreateTaskDto): Promise<Task> {
    await this.projectService.findOne(projectId);
    return this.taskRepo.create(projectId, dto);
  }

  // read all
  async findAll(
    projectId: number,
    options: FindTasksOptions = {},
  ): Promise<PaginatedTasks> {
    await this.projectService.findOne(projectId);
    return this.taskRepo.findAll({ ...options, projectId });
  }

  // read one
  async findOne(id: number): Promise<Task> {
    const found = await this.taskRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return found;
  }

  // update
  async update(id: number, dto: UpdateTaskDto): Promise<Task> {
    const updated = await this.taskRepo.update(id, dto);
    if (!updated) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return updated;
  }

  // delete
  async remove(id: number): Promise<void> {
    const deleted = await this.taskRepo.remove(id);
    if (!deleted) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
  }
}
