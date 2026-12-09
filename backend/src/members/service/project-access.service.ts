import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MemberRepo } from '../repository/member.repository.js';
import { MemberRole } from '../entities/member-role.enum.js';
import { Project } from '../../projects/entities/project.entity.js';
import { ProjectStatus } from '../../projects/entities/project-status.enum.js';
import type {
  ProjectAccess,
  ProjectContent,
  ResourceAccess,
} from '../types/member.types.js';

@Injectable()
export class ProjectAccessService {
  constructor(private readonly memberRepo: MemberRepo) {}

  async getAccess(projectId: number, userId: number): Promise<ProjectAccess> {
    const access = await this.findAccess(projectId, userId);
    if (!access) {
      throw new NotFoundException(`Project with id ${projectId} not found`);
    }
    return access;
  }

  async requireResourceAccess<T extends { projectId: number }>(
    resource: T | null,
    userId: number,
    notFoundMessage: string,
  ): Promise<ResourceAccess<T>> {
    const access =
      resource && (await this.findAccess(resource.projectId, userId));
    if (!resource || !access) {
      throw new NotFoundException(notFoundMessage);
    }
    return { ...access, resource };
  }

  async getRole(projectId: number, userId: number): Promise<MemberRole> {
    const { role } = await this.getAccess(projectId, userId);
    return role;
  }

  async assertOwner(projectId: number, userId: number): Promise<void> {
    const { role } = await this.getAccess(projectId, userId);
    this.assertOwnerRole(role);
  }

  assertOwnerRole(role: MemberRole): void {
    if (role !== MemberRole.OWNER) {
      throw new ForbiddenException(
        'Only the project owner can perform this action',
      );
    }
  }

  assertActive(project: Project, content: ProjectContent): void {
    if (project.projectStatus !== ProjectStatus.ACTIVE) {
      throw new BadRequestException(
        `${content} can only be changed on active projects`,
      );
    }
  }

  private async findAccess(
    projectId: number,
    userId: number,
  ): Promise<ProjectAccess | null> {
    const member = await this.memberRepo.findOneWithProject(projectId, userId);
    return member ? { role: member.memberRole, project: member.project } : null;
  }
}
