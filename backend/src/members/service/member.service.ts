import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MemberRepo } from '../repository/member.repository.js';
import { ProjectAccessService } from './project-access.service.js';
import { UserService } from '../../users/service/user.service.js';
import { PublicUser } from '../../users/types/user.types.js';
import { AddMemberDto } from '../dto/add-member.dto.js';
import { MemberRole } from '../entities/member-role.enum.js';
import { MemberResponse, UserSummary } from '../types/member.types.js';
import { rejectDuplicate } from '../../common/database/unique-violation.js';

const DUPLICATE_MEMBER_MESSAGE = 'This user is already a member of the project';

@Injectable()
export class MemberService {
  constructor(
    private readonly memberRepo: MemberRepo,
    private readonly projectAccess: ProjectAccessService,
    private readonly userService: UserService,
  ) {}

  async findAll(
    projectId: number,
    currentUserId: number,
  ): Promise<MemberResponse[]> {
    await this.projectAccess.getRole(projectId, currentUserId);
    const members = await this.memberRepo.findAll(projectId);
    return members.map((member) =>
      toMemberResponse(member.user, member.memberRole),
    );
  }

  findProjectIds(userId: number): Promise<number[]> {
    return this.memberRepo.findProjectIds(userId);
  }

  async findCandidates(
    projectId: number,
    currentUserId: number,
  ): Promise<UserSummary[]> {
    await this.projectAccess.assertOwner(projectId, currentUserId);
    const members = await this.memberRepo.findAll(projectId);
    const users = await this.userService.findAllExcept(
      members.map((member) => member.userId),
    );
    return users.map(toUserSummary);
  }

  async add(
    projectId: number,
    currentUserId: number,
    dto: AddMemberDto,
  ): Promise<MemberResponse> {
    await this.projectAccess.assertOwner(projectId, currentUserId);
    const user = await this.userService.findOne(dto.userId);
    await rejectDuplicate(
      () => this.memberRepo.create(projectId, user.userId, MemberRole.MEMBER),
      DUPLICATE_MEMBER_MESSAGE,
    );
    return toMemberResponse(user, MemberRole.MEMBER);
  }

  async remove(
    projectId: number,
    currentUserId: number,
    userId: number,
  ): Promise<void> {
    await this.projectAccess.assertOwner(projectId, currentUserId);

    const member = await this.memberRepo.findOne(projectId, userId);
    if (!member) {
      throw new NotFoundException(
        `User with id ${userId} is not a member of this project`,
      );
    }
    if (member.memberRole === MemberRole.OWNER) {
      throw new BadRequestException('The project owner cannot be removed');
    }

    await this.memberRepo.remove(projectId, userId);
  }
}

function toUserSummary(user: PublicUser): UserSummary {
  return {
    userId: user.userId,
    userName: user.userName,
  };
}

function toMemberResponse(
  user: PublicUser,
  memberRole: MemberRole,
): MemberResponse {
  return { ...toUserSummary(user), userEmail: user.userEmail, memberRole };
}
