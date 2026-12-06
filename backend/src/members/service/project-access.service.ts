import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MemberRepo } from '../repository/member.repository.js';
import { MemberRole } from '../entities/member-role.enum.js';

@Injectable()
export class ProjectAccessService {
  constructor(private readonly memberRepo: MemberRepo) {}

  async findRole(
    projectId: number,
    userId: number,
  ): Promise<MemberRole | null> {
    const member = await this.memberRepo.findOne(projectId, userId);
    return member?.memberRole ?? null;
  }

  async getRole(projectId: number, userId: number): Promise<MemberRole> {
    const role = await this.findRole(projectId, userId);
    if (!role) {
      throw new NotFoundException(`Project with id ${projectId} not found`);
    }
    return role;
  }

  async assertOwner(projectId: number, userId: number): Promise<void> {
    const role = await this.getRole(projectId, userId);
    this.assertOwnerRole(role);
  }

  assertOwnerRole(role: MemberRole): void {
    if (role !== MemberRole.OWNER) {
      throw new ForbiddenException(
        'Only the project owner can perform this action',
      );
    }
  }
}
