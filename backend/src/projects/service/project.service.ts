import { Injectable, NotFoundException } from '@nestjs/common';
import { Project } from '../entities/project.entity.js';
import { CreateProjectDto } from '../dto/create-project.dto.js';
import { UpdateProjectDto } from '../dto/update-project.dto.js';
import {
  PaginatedProjects,
  ProjectRepo,
} from '../repository/project.repository.js';
import type { FindProjectsOptions } from '../types/project-query.types.js';

@Injectable()
export class ProjectService {
  constructor(private readonly projectRepo: ProjectRepo) {}

  // create
  async create(dto: CreateProjectDto): Promise<Project> {
    return this.projectRepo.create(dto);
  }

  // delete - throws 404 if no project has this id
  async remove(id: number): Promise<void> {
    const deleted = await this.projectRepo.remove(id);
    if (!deleted) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
  }

  // read all - search, filter, sort and pagination are done by the repository in one query.
  // an empty result is NOT an error: it is the "no projects found" empty state
  async findAll(options: FindProjectsOptions = {}): Promise<PaginatedProjects> {
    return this.projectRepo.findAll(options);
  }

  // read one - throws 404 if no project has this id
  async findOne(id: number): Promise<Project> {
    const found = await this.projectRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
    return found;
  }

  // update - throws 404 if no project has this id
  async update(id: number, dto: UpdateProjectDto): Promise<Project> {
    const updated = await this.projectRepo.update(id, dto);
    if (!updated) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
    return updated;
  }
}
