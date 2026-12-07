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
import { CreateProjectDto } from '../dto/create-project.dto.js';
import { UpdateProjectDto } from '../dto/update-project.dto.js';
import { ProjectsQueryDto } from '../dto/projects-query.dto.js';
import { ProjectService } from '../service/project.service.js';
import type {
  PaginatedProjectsWithRole,
  ProjectWithRole,
} from '../types/project.types.js';
import { CurrentUserId } from '../../auth/decorators/current-user-id.decorator.js';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  // example: GET /projects?search=web&status=active&sortBy=projectName&sortOrder=asc&page=1&limit=10
  @Get()
  findAll(
    @Query() query: ProjectsQueryDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<PaginatedProjectsWithRole> {
    return this.projectService.findAll(currentUserId, query);
  }

  // example: GET /projects/5
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<ProjectWithRole> {
    return this.projectService.findOneForUser(id, currentUserId);
  }

  // example: POST /projects
  @Post()
  create(
    @Body() createProjectDto: CreateProjectDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<ProjectWithRole> {
    return this.projectService.create(createProjectDto, currentUserId);
  }

  // example: PATCH /projects/5
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProjectDto: UpdateProjectDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<ProjectWithRole> {
    return this.projectService.update(id, updateProjectDto, currentUserId);
  }

  // example: DELETE /projects/5
  @Delete(':id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<void> {
    return this.projectService.remove(id, currentUserId);
  }
}
