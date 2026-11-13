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
import { Project } from '../entities/project.entity.js';
import { ProjectService } from '../service/project.service.js';
import type {PaginatedProjects} from '../repository/project.repository.js';

@Controller('projects')
export class ProjectController {

    constructor(private readonly projectService: ProjectService) {}

    //GET /projects
    //example: GET /projects?search=web&status=active&sortBy=projectName&sortOrder=asc&page=1&limit=10
    @Get()
   findAll(@Query() query: ProjectsQueryDto): Promise<PaginatedProjects>
    {
        return this.projectService.findAll(query);
    }


    //GET /projects/:id
    //example: GET /projects/5
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number): Promise<Project>
    {
        return this.projectService.findOne(id);
    }


    //POST /projects
    //example: POST /projects
    @Post()
    create(@Body() createProjectDto: CreateProjectDto): Promise<Project> {
        return this.projectService.create(createProjectDto);
    }


    //PATCH /projects/:id
    //example: PATCH /projects/5
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() updateProjectDto: UpdateProjectDto): Promise<Project> {
        return this.projectService.update(id, updateProjectDto);
    }


    //DELETE /projects/:id
    //example: DELETE /projects/5
    @Delete(':id')
    @HttpCode(204)
    remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
        return this.projectService.remove(id);
    }





}