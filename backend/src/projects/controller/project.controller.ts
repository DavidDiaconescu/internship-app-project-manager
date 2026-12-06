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
import { CurrentUser } from '../../auth/decorators/current-user.decorator.js';
import type { JwtPayload } from '../../auth/types/auth.types.js';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  // example: GET /projects?search=web&status=active&sortBy=projectName&sortOrder=asc&page=1&limit=10
  @Get()
  findAll(
    @Query() query: ProjectsQueryDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<PaginatedProjectsWithRole> {
    return this.projectService.findAll(user.sub, query);
  }

  // example: GET /projects/5
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<ProjectWithRole> {
    return this.projectService.findOneForUser(id, user.sub);
  }

  // example: POST /projects
  @Post()
  create(
    @Body() createProjectDto: CreateProjectDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<ProjectWithRole> {
    return this.projectService.create(createProjectDto, user.sub);
  }

  // example: PATCH /projects/5
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProjectDto: UpdateProjectDto,
    @CurrentUser() user: JwtPayload,
  ): Promise<ProjectWithRole> {
    return this.projectService.update(id, updateProjectDto, user.sub);
  }

  // example: DELETE /projects/5
  @Delete(':id')
  @HttpCode(204)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: JwtPayload,
  ): Promise<void> {
    return this.projectService.remove(id, user.sub);
  }
}
