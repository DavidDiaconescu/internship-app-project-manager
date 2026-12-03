'use client';

import { ReusableModal } from '@/components/common/reusable-modal';
import { Button } from '@/components/common/button';
import { DialogActions } from '@/components/common/dialog-actions';

type ConfirmDialogProps = {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    pendingLabel?: string;
    isPending: boolean;
    onConfirm: () => void;
    onCancel: () => void;
};

export function ConfirmDialog({
    isOpen,
    title,
    message,
    confirmLabel = 'Delete',
    pendingLabel = 'Deleting…',
    isPending,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    return (
        <ReusableModal isOpen={isOpen} onClose={onCancel} title={title}>
            <div className="flex flex-col gap-5 p-5">
                <p className="text-sm text-zinc-700">{message}</p>

                <DialogActions>
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={onConfirm} disabled={isPending}>
                        {isPending ? pendingLabel : confirmLabel}
                    </Button>
                </DialogActions>
            </div>
        </ReusableModal>
    );
}
