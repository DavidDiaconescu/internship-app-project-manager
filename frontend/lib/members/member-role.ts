import { getBadgeStyle, type BadgeColors, type BadgeStyle } from '@/lib/common/badge-style';
import { MEMBER_ROLE_LABELS, type MemberRole } from '@/types/members';

const ROLE_COLORS: Record<MemberRole, BadgeColors> = {
    owner: { badge: 'bg-teal-50 text-teal-800', dot: 'bg-teal-600' },
    member: { badge: 'bg-indigo-50 text-indigo-800', dot: 'bg-indigo-600' },
};

export function getRoleStyle(role: string): BadgeStyle {
    return getBadgeStyle(role, ROLE_COLORS, MEMBER_ROLE_LABELS);
}
