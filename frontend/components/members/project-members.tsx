'use client';

import { Users } from 'lucide-react';
import { Button } from '@/components/common/button';
import { ProjectMembersDialog } from '@/components/members/project-members-dialog';
import { useMembersDialog } from '@/hooks/members/use-members-dialog';
import { addMemberAction, removeMemberAction } from '@/lib/members/members.actions';
import type { UserSummary } from '@/types/auth';
import type { ProjectMember } from '@/types/members';

type ProjectMembersProps = {
    projectId: number;
    members: ProjectMember[];
    candidates: UserSummary[];
    isManageAllowed: boolean;
};

export function ProjectMembers({ projectId, members, candidates, isManageAllowed }: ProjectMembersProps) {
    const dialog = useMembersDialog();

    return (
        <>
            <Button variant="secondary" onClick={dialog.open}>
                <Users size={16} aria-hidden="true" />
                Members ({members.length})
            </Button>

            <ProjectMembersDialog
                isOpen={dialog.isOpen}
                members={members}
                candidates={candidates}
                isLoadingCandidates={dialog.isLoading}
                isManageAllowed={isManageAllowed}
                onClose={dialog.close}
                onAdd={(userId) => addMemberAction(projectId, userId)}
                onRemove={(userId) => removeMemberAction(projectId, userId)}
            />
        </>
    );
}
