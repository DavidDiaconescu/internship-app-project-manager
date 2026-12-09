import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectMember } from '../entities/project-member.entity.js';
import { MemberRole } from '../entities/member-role.enum.js';

@Injectable()
export class MemberRepo {
  constructor(
    @InjectRepository(ProjectMember)
    private readonly repository: Repository<ProjectMember>,
  ) {}

  create(
    projectId: number,
    userId: number,
    memberRole: MemberRole,
  ): Promise<ProjectMember> {
    const member = this.repository.create({ projectId, userId, memberRole });
    return this.repository.save(member);
  }

  findAll(projectId: number): Promise<ProjectMember[]> {
    return this.repository.find({
      where: { projectId },
      relations: { user: true },
      order: { memberRole: 'ASC', user: { userName: 'ASC' } },
    });
  }

  findOne(projectId: number, userId: number): Promise<ProjectMember | null> {
    return this.repository.findOneBy({ projectId, userId });
  }

  findOneWithProject(
    projectId: number,
    userId: number,
  ): Promise<ProjectMember | null> {
    return this.repository.findOne({
      where: { projectId, userId },
      relations: { project: true },
    });
  }

  async findProjectIds(userId: number): Promise<number[]> {
    const memberships = await this.repository.find({
      where: { userId },
      select: { projectId: true },
    });
    return memberships.map((membership) => membership.projectId);
  }

  async remove(projectId: number, userId: number): Promise<void> {
    await this.repository.delete({ projectId, userId });
  }
}
