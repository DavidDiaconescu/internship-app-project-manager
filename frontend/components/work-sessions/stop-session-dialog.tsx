'use client';

import { ReusableModal } from '@/components/common/reusable-modal';
import { StopSessionForm } from '@/components/work-sessions/stop-session-form';
import type { ActiveSession } from '@/types/work-sessions';

type StopSessionDialogProps = {
    session: ActiveSession;
    isOpen: boolean;
    onClose: () => void;
};

export function StopSessionDialog({ session, isOpen, onClose }: StopSessionDialogProps) {
    return (
        <ReusableModal
            isOpen={isOpen}
            onClose={onClose}
            title="Stop timer"
            description={`Working on "${session.taskName}". Add a short note about what you did (optional).`}
        >
            <StopSessionForm sessionId={session.sessionId} onClose={onClose} />
        </ReusableModal>
    );
}
