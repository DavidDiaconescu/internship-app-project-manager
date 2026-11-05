import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../entities/project.entity.js';
import { CreateProjectDto } from '../dto/create-project.dto.js';
import { UpdateProjectDto } from '../dto/update-project.dto.js';
import {
    FindProjectsOptions,
    PaginatedProjects,
    ProjectRepo,
} from '../repository/project.repository.js';

@Injectable()
export class ProjectService {

   //here we will create the business logic
    constructor(private readonly projectRepo: ProjectRepo) {}

    async create(dto: CreateProjectDto): Promise<Project>
    {
        return this.projectRepo.create(dto);
    }

    //delete - throws 404 if no project has this id
    async remove(id: number): Promise<void> {
        const deleted = await this.projectRepo.remove(id); //true = deleted, false = no project with this id
    //the variable declaration helps us throw the 404 error if the deletion fails
        if (!deleted) {
            throw new NotFoundException(`Project with id ${id} not found`); //NestJS turns this into a 404 response
        }
    }

    //read - search, filter, sort and pagination are all done by the repository in one query
    //an empty result is NOT an error: it is the "no projects found" empty state
    async findAll(options: FindProjectsOptions = {}): Promise<PaginatedProjects> {
        return this.projectRepo.findAll(options);
    }


    async findOne(id: number): Promise<Project> {
        const found = await this.projectRepo.findOne(id);
        if (!found) {
            throw new NotFoundException(`Project with id ${id} not found`);

        }
        return found;
    }

    //update
    async update(id: number, dto: UpdateProjectDto): Promise<Project> {
        const updated = await this.projectRepo.update(id, dto);
        if (!updated) {
            throw new NotFoundException(`Project with id ${id} not found`);

        }
        return updated;
    }


}