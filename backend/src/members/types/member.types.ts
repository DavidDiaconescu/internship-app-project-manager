import { PublicUser } from '../../users/types/user.types.js';
import { MemberRole } from '../entities/member-role.enum.js';
import { Project } from '../../projects/entities/project.entity.js';

export type UserSummary = Pick<PublicUser, 'userId' | 'userName'>;

export type MemberResponse = Pick<
  PublicUser,
  'userId' | 'userName' | 'userEmail'
> & {
  memberRole: MemberRole;
};

export type ProjectAccess = {
  role: MemberRole;
  project: Project;
};

export type ResourceAccess<T> = ProjectAccess & {
  resource: T;
};

export type ProjectContent = 'Tasks' | 'Labels' | 'Comments' | 'Work sessions';
