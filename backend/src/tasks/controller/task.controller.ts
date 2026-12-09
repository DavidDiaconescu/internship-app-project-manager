import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateTaskDto } from '../dto/create-task.dto.js';
import { UpdateTaskDto } from '../dto/update-task.dto.js';
import { TasksQueryDto } from '../dto/tasks-query.dto.js';
import { SetTaskLabelsDto } from '../dto/set-task-labels.dto.js';
import { Task } from '../entities/task.entity.js';
import { TaskService } from '../service/task.service.js';
import type { PaginatedTasks } from '../repository/task.repository.js';
import { CurrentUserId } from '../../auth/decorators/current-user-id.decorator.js';

@Controller()
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  // example: GET /projects/3/tasks?search=login&status=to_do&sortBy=taskName&sortOrder=asc&page=1&limit=10
  @Get('projects/:projectId/tasks')
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Query() query: TasksQueryDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<PaginatedTasks> {
    return this.taskService.findAll(projectId, currentUserId, query);
  }

  // example: GET /tasks/12
  @Get('tasks/:id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<Task> {
    return this.taskService.findOneForUser(id, currentUserId);
  }

  // example: POST /projects/3/tasks
  @Post('projects/:projectId/tasks')
  create(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() createTaskDto: CreateTaskDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<Task> {
    return this.taskService.create(projectId, createTaskDto, currentUserId);
  }

  // example: PATCH /tasks/12
  @Patch('tasks/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<Task> {
    return this.taskService.update(id, updateTaskDto, currentUserId);
  }

  // example: DELETE /tasks/12
  @Delete('tasks/:id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<void> {
    return this.taskService.remove(id, currentUserId);
  }

  // example: PUT /tasks/12/labels
  @Put('tasks/:id/labels')
  setLabels(
    @Param('id', ParseIntPipe) id: number,
    @Body() setTaskLabelsDto: SetTaskLabelsDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<Task> {
    return this.taskService.setLabels(id, setTaskLabelsDto, currentUserId);
  }
}
