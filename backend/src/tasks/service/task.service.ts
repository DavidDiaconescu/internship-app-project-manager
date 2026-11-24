import { Task } from '../entities/task.entity.js';
import { CreateTaskDto } from '../dto/create-task.dto.js';
import { UpdateTaskDto } from '../dto/update-task.dto.js';
import { PaginatedTasks, TaskRepo } from '../repository/task.repository.js';
import type { FindTasksOptions } from '../types/task-query.types.js';
import { ProjectService } from '../../projects/service/project.service.js';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ProjectStatus } from '../../projects/entities/project-status.enum.js';

@Injectable()
export class TaskService {
  constructor(
    private readonly taskRepo: TaskRepo,
    private readonly projectService: ProjectService,
  ) {}

  async create(projectId: number, dto: CreateTaskDto): Promise<Task> {
    await this.assertProjectIsActive(projectId);
    return this.taskRepo.create(projectId, dto);
  }

  async findAll(
    projectId: number,
    options: FindTasksOptions = {},
  ): Promise<PaginatedTasks> {
    await this.projectService.findOne(projectId);
    return this.taskRepo.findAll({ ...options, projectId });
  }

  async findOne(id: number): Promise<Task> {
    const found = await this.taskRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return found;
  }

  async update(id: number, dto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id);
    await this.assertProjectIsActive(task.projectId);
    await this.taskRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const task = await this.findOne(id);
    await this.assertProjectIsActive(task.projectId);
    await this.taskRepo.remove(id);
  }

  private async assertProjectIsActive(projectId: number): Promise<void> {
    const project = await this.projectService.findOne(projectId);
    if (project.projectStatus !== ProjectStatus.ACTIVE) {
      throw new BadRequestException(
        'Tasks can only be changed on active projects',
      );
    }
  }
}
