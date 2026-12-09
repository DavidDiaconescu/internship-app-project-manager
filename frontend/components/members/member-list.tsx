import { UserMinus } from 'lucide-react';
import { IconButton } from '@/components/common/icon-button';
import { StatusBadge } from '@/components/common/status-badge';
import { UserIdentity } from '@/components/common/user-identity';
import { getRoleStyle } from '@/lib/members/member-role';
import { OWNER_ROLE, type ProjectMember } from '@/types/members';

type MemberListProps = {
    members: ProjectMember[];
    isRemoveAllowed: boolean;
    onRemove: (member: ProjectMember) => void;
};

export function MemberList({ members, isRemoveAllowed, onRemove }: MemberListProps) {
    return (
        <ul className="flex flex-col divide-y divide-zinc-100" aria-label="Members">
            {members.map((member) => (
                <li key={member.userId} className="flex items-center justify-between gap-3 py-2.5">
                    <UserIdentity user={member} />

                    <div className="flex shrink-0 items-center gap-1">
                        <StatusBadge style={getRoleStyle(member.memberRole)} />
                        {isRemoveAllowed && member.memberRole !== OWNER_ROLE && (
                            <IconButton
                                icon={UserMinus}
                                label={`Remove ${member.userName}`}
                                onClick={() => onRemove(member)}
                                variant="danger"
                            />
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}
