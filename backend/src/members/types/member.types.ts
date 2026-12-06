import { PublicUser } from '../../users/types/user.types.js';
import { MemberRole } from '../entities/member-role.enum.js';

export type UserSummary = Pick<PublicUser, 'userId' | 'userName' | 'userEmail'>;

export type MemberResponse = UserSummary & {
  memberRole: MemberRole;
};
