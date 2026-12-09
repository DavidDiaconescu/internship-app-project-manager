'use client';

import { Button } from '@/components/common/button';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { DialogActions } from '@/components/common/dialog-actions';
import { ErrorMessage } from '@/components/common/error-message';
import { ReusableModal } from '@/components/common/reusable-modal';
import { CandidateList } from '@/components/members/candidate-list';
import { MemberList } from '@/components/members/member-list';
import { useActionSubmit } from '@/hooks/common/use-action-submit';
import { useEntityDialogs } from '@/hooks/common/use-entity-dialogs';
import type { ActionResult } from '@/lib/common/action-result';
import type { UserSummary } from '@/types/auth';
import type { ProjectMember } from '@/types/members';

type ProjectMembersDialogProps = {
    isOpen: boolean;
    members: ProjectMember[];
    candidates: UserSummary[];
    isLoadingCandidates: boolean;
    isManageAllowed: boolean;
    onClose: () => void;
    onAdd: (userId: number) => Promise<ActionResult>;
    onRemove: (userId: number) => Promise<ActionResult>;
};

export function ProjectMembersDialog({
    isOpen,
    members,
    candidates,
    isLoadingCandidates,
    isManageAllowed,
    onClose,
    onAdd,
    onRemove,
}: ProjectMembersDialogProps) {
    const dialogs = useEntityDialogs<ProjectMember>();
    const memberToRemove = dialogs.itemToDelete;
    const hasOtherMembers = members.length > 1;
    const add = useActionSubmit((candidate: UserSummary) => onAdd(candidate.userId));
    const error = add.serverError ?? dialogs.deleteError;

    function addCandidate(candidate: UserSummary) {
        dialogs.clearDeleteError();
        add.submit(candidate);
    }

    function requestRemove(member: ProjectMember) {
        add.clearError();
        dialogs.requestDelete(member);
    }

    function confirmRemove() {
        dialogs.confirmDelete((member) => onRemove(member.userId));
    }

    return (
        <>
            <ReusableModal
                isOpen={isOpen}
                onClose={onClose}
                title="Members"
                description={
                    isManageAllowed
                        ? 'Add people to this project or remove them.'
                        : 'People who have access to this project.'
                }
            >
                <div className="flex flex-col gap-4 p-5">
                    <ErrorMessage message={error} />

                    <MemberList members={members} isRemoveAllowed={isManageAllowed} onRemove={requestRemove} />

                    {isManageAllowed && !hasOtherMembers && (
                        <p className="text-sm text-zinc-500">Only you are in this project.</p>
                    )}

                    {isManageAllowed && (
                        <CandidateList
                            candidates={candidates}
                            isLoading={isLoadingCandidates}
                            pendingUserId={add.pendingValues?.userId ?? null}
                            isPending={add.isPending}
                            onAdd={addCandidate}
                        />
                    )}

                    <DialogActions>
                        <Button variant="secondary" onClick={onClose}>
                            Done
                        </Button>
                    </DialogActions>
                </div>
            </ReusableModal>

            <ConfirmDialog
                isOpen={memberToRemove !== null}
                title="Remove member"
                message={`Remove "${memberToRemove?.userName ?? ''}" from this project? They will lose access to it.`}
                confirmLabel="Remove"
                pendingLabel="Removing…"
                isPending={dialogs.isDeleting}
                onConfirm={confirmRemove}
                onCancel={dialogs.cancelDelete}
            />
        </>
    );
}
