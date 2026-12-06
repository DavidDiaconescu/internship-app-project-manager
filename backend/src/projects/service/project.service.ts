import { Injectable, NotFoundException } from '@nestjs/common';
import { Project } from '../entities/project.entity.js';
import { CreateProjectDto } from '../dto/create-project.dto.js';
import { UpdateProjectDto } from '../dto/update-project.dto.js';
import { ProjectRepo } from '../repository/project.repository.js';
import type { FindProjectsOptions } from '../types/project-query.types.js';
import type {
  PaginatedProjectsWithRole,
  ProjectWithRole,
} from '../types/project.types.js';
import { ProjectAccessService } from '../../members/service/project-access.service.js';
import { MemberRole } from '../../members/entities/member-role.enum.js';

@Injectable()
export class ProjectService {
  constructor(
    private readonly projectRepo: ProjectRepo,
    private readonly projectAccess: ProjectAccessService,
  ) {}

  async create(
    dto: CreateProjectDto,
    userId: number,
  ): Promise<ProjectWithRole> {
    const project = await this.projectRepo.create(dto, [
      { userId, memberRole: MemberRole.OWNER },
    ]);
    return withRole(project, MemberRole.OWNER);
  }

  // delete - only the owner; throws 404 if the user is not a member of this project
  async remove(id: number, userId: number): Promise<void> {
    await this.projectAccess.assertOwner(id, userId);
    const deleted = await this.projectRepo.remove(id);
    if (!deleted) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
  }

  // read all - only the projects the user is a member of; search, filter, sort and pagination are done by the repository in one query.
  // an empty result is NOT an error: it is the "no projects found" empty state
  async findAll(
    userId: number,
    options: FindProjectsOptions = {},
  ): Promise<PaginatedProjectsWithRole> {
    const result = await this.projectRepo.findAll(userId, options);
    return {
      ...result,
      items: result.items.map((project) =>
        withRole(project, project.members[0].memberRole),
      ),
    };
  }

  async findOneForUser(id: number, userId: number): Promise<ProjectWithRole> {
    const role = await this.projectAccess.getRole(id, userId);
    return withRole(await this.findOneWithoutAccessCheck(id), role);
  }

  // read one - throws 404 if no project has this id
  async findOneWithoutAccessCheck(id: number): Promise<Project> {
    const found = await this.projectRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
    return found;
  }

  // update - only the owner; throws 404 if the user is not a member of this project
  async update(
    id: number,
    dto: UpdateProjectDto,
    userId: number,
  ): Promise<ProjectWithRole> {
    await this.projectAccess.assertOwner(id, userId);
    const updated = await this.projectRepo.update(id, dto);
    if (!updated) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
    return withRole(updated, MemberRole.OWNER);
  }
}

function withRole(
  project: Project,
  currentUserRole: MemberRole,
): ProjectWithRole {
  const { members: _members, ...projectData } = project;
  return { ...projectData, currentUserRole };
}
