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
  Query,
} from '@nestjs/common';
import { CreateTaskDto } from '../dto/create-task.dto.js';
import { UpdateTaskDto } from '../dto/update-task.dto.js';
import { TasksQueryDto } from '../dto/tasks-query.dto.js';
import { Task } from '../entities/task.entity.js';
import { TaskService } from '../service/task.service.js';
import type { PaginatedTasks } from '../repository/task.repository.js';

@Controller()
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  //GET /projects/:projectId/tasks
  //example: GET /projects/3/tasks?search=login&status=to_do&sortBy=taskName&sortOrder=asc&page=1&limit=10
  @Get('projects/:projectId/tasks')
  findAll(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Query() query: TasksQueryDto,
  ): Promise<PaginatedTasks> {
    return this.taskService.findAll(projectId, query);
  }

  //GET /tasks/:id
  //example: GET /tasks/12
  @Get('tasks/:id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Task> {
    return this.taskService.findOne(id);
  }

  //POST /projects/:projectId/tasks
  //example: POST /projects/3/tasks
  @Post('projects/:projectId/tasks')
  create(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Body() createTaskDto: CreateTaskDto,
  ): Promise<Task> {
    return this.taskService.create(projectId, createTaskDto);
  }

  //PATCH /tasks/:id
  //example: PATCH /tasks/12
  @Patch('tasks/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    return this.taskService.update(id, updateTaskDto);
  }

  //DELETE /tasks/:id
  //example: DELETE /tasks/12
  @Delete('tasks/:id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.taskService.remove(id);
  }
}
