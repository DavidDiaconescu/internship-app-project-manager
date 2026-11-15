'use client';


import { ReusableModal } from '@/components/reusable-modal';
import { Button } from '@/components/button';

type ConfirmDialogProps = {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    pendingLabel: string;
    isPending: boolean; // true while the confirmed action is running
    onConfirm: () => void;
    onCancel: () => void;
};

export function ConfirmDialog({
    isOpen,
    title,
    message,
    confirmLabel,
    pendingLabel,
    isPending,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    return (
        <ReusableModal isOpen={isOpen} onClose={onCancel} title={title}>
            <div className="flex flex-col gap-5 p-5">
                <p className="text-sm text-zinc-700">{message}</p>

                {/* CHANGED: Cancel and Confirm use the shared Button ("danger" = red) */}
                <div className="flex justify-end gap-2 border-t border-zinc-100 pt-4">
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={onConfirm} disabled={isPending}>
                        {isPending ? pendingLabel : confirmLabel}
                    </Button>
                </div>
            </div>
        </ReusableModal>
    );
}
