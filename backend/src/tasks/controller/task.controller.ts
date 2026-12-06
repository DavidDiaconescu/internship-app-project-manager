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
import { CurrentUser } from '../../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../../auth/types/auth.types.js';

@Controller()
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  // example: GET /projects/3/tasks?search=login&status=to_do&sortBy=taskName&sortOrder=asc&page=1&limit=10
  @Get('projects/:projectId/tasks')
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Query() query: TasksQueryDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<PaginatedTasks> {
    return this.taskService.findAll(projectId, user.sub, query);
  }

  // example: GET /tasks/12
  @Get('tasks/:id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<Task> {
    return this.taskService.findOneForUser(id, user.sub);
  }

  // example: POST /projects/3/tasks
  @Post('projects/:projectId/tasks')
  create(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() createTaskDto: CreateTaskDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<Task> {
    return this.taskService.create(projectId, createTaskDto, user.sub);
  }

  // example: PATCH /tasks/12
  @Patch('tasks/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<Task> {
    return this.taskService.update(id, updateTaskDto, user.sub);
  }

  // example: DELETE /tasks/12
  @Delete('tasks/:id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<void> {
    return this.taskService.remove(id, user.sub);
  }

  // example: PUT /tasks/12/labels
  @Put('tasks/:id/labels')
  setLabels(
    @Param('id', ParseIntPipe) id: number,
    @Body() setTaskLabelsDto: SetTaskLabelsDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<Task> {
    return this.taskService.setLabels(id, setTaskLabelsDto, user.sub);
  }
}
