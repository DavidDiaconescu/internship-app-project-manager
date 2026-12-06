import { Task } from '../entities/task.entity.js';
import { CreateTaskDto } from '../dto/create-task.dto.js';
import { UpdateTaskDto } from '../dto/update-task.dto.js';
import { PaginatedTasks, TaskRepo } from '../repository/task.repository.js';
import type { FindTasksOptions } from '../types/task-query.types.js';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TaskStatus } from '../entities/task-status.enum.js';
import { SetTaskLabelsDto } from '../dto/set-task-labels.dto.js';
import { LabelService } from '../../labels/service/label.service.js';
import { ProjectAccessService } from '../../members/service/project-access.service.js';
import { MemberRole } from '../../members/entities/member-role.enum.js';
import type { ResourceAccess } from '../../members/types/member.types.js';

const READ_ONLY_TASKS_MESSAGE = 'Tasks can only be changed on active projects';

@Injectable()
export class TaskService {
  constructor(
    private readonly taskRepo: TaskRepo,
    private readonly labelService: LabelService,
    private readonly projectAccess: ProjectAccessService,
  ) {}

  async create(
    projectId: number,
    dto: CreateTaskDto,
    userId: number,
  ): Promise<Task> {
    const { project } = await this.projectAccess.getAccess(projectId, userId);
    this.projectAccess.assertActive(project, READ_ONLY_TASKS_MESSAGE);

    const { labelIds, ...data } = dto;
    if (labelIds?.length) {
      this.assertLabelsCanChange(dto.taskStatus);
      await this.assertLabelsBelongToProject(labelIds, projectId);
    }

    const task = await this.taskRepo.create(projectId, data, labelIds ?? []);
    return this.findOne(task.taskId);
  }

  async findAll(
    projectId: number,
    userId: number,
    options: FindTasksOptions = {},
  ): Promise<PaginatedTasks> {
    await this.projectAccess.getRole(projectId, userId);
    return this.taskRepo.findAll({ ...options, projectId });
  }

  async findOneForUser(id: number, userId: number): Promise<Task> {
    const { resource: task } = await this.findWithAccess(id, userId);
    return task;
  }

  async update(id: number, dto: UpdateTaskDto, userId: number): Promise<Task> {
    const {
      resource: task,
      role,
      project,
    } = await this.findWithAccess(id, userId);
    this.assertDoneStatusCanChange(task, dto.taskStatus, role);
    this.projectAccess.assertActive(project, READ_ONLY_TASKS_MESSAGE);
    await this.taskRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number, userId: number): Promise<void> {
    const { role, project } = await this.findWithAccess(id, userId);
    this.projectAccess.assertOwnerRole(role);
    this.projectAccess.assertActive(project, READ_ONLY_TASKS_MESSAGE);
    await this.taskRepo.remove(id);
  }

  async setLabels(
    id: number,
    dto: SetTaskLabelsDto,
    userId: number,
  ): Promise<Task> {
    const { resource: task, project } = await this.findWithAccess(id, userId);
    this.projectAccess.assertActive(project, READ_ONLY_TASKS_MESSAGE);
    this.assertLabelsCanChange(task.taskStatus);

    if (dto.labelIds.length > 0) {
      await this.assertLabelsBelongToProject(dto.labelIds, task.projectId);
    }

    await this.taskRepo.setLabels(id, dto.labelIds);
    return this.findOne(id);
  }

  private async findOne(id: number): Promise<Task> {
    const found = await this.taskRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }
    return found;
  }

  private async findWithAccess(
    id: number,
    userId: number,
  ): Promise<ResourceAccess<Task>> {
    return this.projectAccess.requireResourceAccess(
      await this.taskRepo.findOne(id),
      userId,
      `Task with id ${id} not found`,
    );
  }

  private assertDoneStatusCanChange(
    task: Task,
    nextStatus: TaskStatus | undefined,
    role: MemberRole,
  ): void {
    const isReopening =
      task.taskStatus === TaskStatus.DONE &&
      nextStatus !== undefined &&
      nextStatus !== TaskStatus.DONE;
    if (isReopening && role !== MemberRole.OWNER) {
      throw new ForbiddenException(
        'Only the project owner can change the status of a done task',
      );
    }
  }

  private assertLabelsCanChange(status: TaskStatus | undefined): void {
    if (status === TaskStatus.DONE) {
      throw new BadRequestException('Labels cannot be changed on done tasks');
    }
  }

  private async assertLabelsBelongToProject(
    labelIds: number[],
    projectId: number,
  ): Promise<void> {
    const labels = await this.labelService.findByIds(labelIds);

    const foundIds = labels.map((label) => label.labelId);
    const missingIds = labelIds.filter(
      (labelId) => !foundIds.includes(labelId),
    );
    if (missingIds.length > 0) {
      throw new NotFoundException(
        `Labels with ids ${missingIds.join(', ')} not found`,
      );
    }

    if (labels.some((label) => label.projectId !== projectId)) {
      throw new BadRequestException(
        'Labels must belong to the same project as the task',
      );
    }
  }
}
