import { PublicUser } from '../../users/types/user.types.js';
import { MemberRole } from '../entities/member-role.enum.js';

export type MemberResponse = Pick<
  PublicUser,
  'userId' | 'userName' | 'userEmail'
> & {
  memberRole: MemberRole;
};
