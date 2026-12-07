import type { User } from '@/types/auth';

// keep in sync with MemberRole in the backend
export const MEMBER_ROLES = ['owner', 'member'] as const;
export type MemberRole = (typeof MEMBER_ROLES)[number];

export const OWNER_ROLE: MemberRole = 'owner';

export const MEMBER_ROLE_LABELS: Record<MemberRole, string> = {
    owner: 'Owner',
    member: 'Member',
};

export type ProjectMember = Pick<User, 'userId' | 'userName' | 'userEmail'> & {
    memberRole: MemberRole;
};
