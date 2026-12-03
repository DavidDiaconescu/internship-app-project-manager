'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/common/button';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { DialogActions } from '@/components/common/dialog-actions';
import { ErrorMessage } from '@/components/common/error-message';
import { ReusableModal } from '@/components/common/reusable-modal';
import { LabelChipButton } from '@/components/labels/label-chip-button';
import { LabelForm } from '@/components/labels/label-form';
import { useEntityDialogs } from '@/hooks/common/use-entity-dialogs';
import type { ActionResult } from '@/lib/common/action-result';
import type { Label, LabelFormValues } from '@/types/labels';

type ManageLabelsDialogProps = {
    isOpen: boolean;
    labels: Label[];
    onClose: () => void;
    onCreate: (values: LabelFormValues) => Promise<ActionResult>;
    onUpdate: (labelId: number, values: LabelFormValues) => Promise<ActionResult>;
    onDelete: (labelId: number) => Promise<ActionResult>;
};

export function ManageLabelsDialog({ isOpen, labels, onClose, onCreate, onUpdate, onDelete }: ManageLabelsDialogProps) {
    const dialogs = useEntityDialogs<Label>();
    const labelToDelete = dialogs.itemToDelete;
    const editingLabel = dialogs.editingItem;

    const title = !dialogs.isFormOpen ? 'Labels' : editingLabel ? 'Edit label' : 'New label';
    const description = !dialogs.isFormOpen
        ? 'Click a label to rename it, change its color or delete it.'
        : editingLabel
          ? 'Update the name or color, or delete the label.'
          : 'Pick a name and a color.';

    function close() {
        dialogs.closeForm();
        onClose();
    }

    async function handleSubmit(values: LabelFormValues): Promise<void> {
        await dialogs.submitForm((label) => (label ? onUpdate(label.labelId, values) : onCreate(values)));
    }

    function confirmDelete() {
        dialogs.confirmDelete(async (label) => {
            const result = await onDelete(label.labelId);
            if (!result.error) {
                dialogs.closeForm();
            }
            return result;
        });
    }

    return (
        <>
            <ReusableModal isOpen={isOpen} onClose={close} title={title} description={description}>
                <ErrorMessage message={dialogs.deleteError} className="mx-5 mt-5" />
                {dialogs.isFormOpen ? (
                    <LabelForm
                        key={editingLabel?.labelId ?? 'new'}
                        label={editingLabel}
                        existingLabels={labels}
                        error={dialogs.formError}
                        onClose={dialogs.closeForm}
                        onSubmit={handleSubmit}
                        onDelete={editingLabel ? () => dialogs.requestDelete(editingLabel) : undefined}
                    />
                ) : (
                    <div className="flex flex-col gap-5 p-5">
                        {labels.length === 0 ? (
                            <p className="text-sm text-zinc-500">
                                No labels yet. Create one to group and filter this project&apos;s tasks.
                            </p>
                        ) : (
                            <ul className="flex flex-wrap gap-2" aria-label="Labels">
                                {labels.map((label) => (
                                    <li key={label.labelId} className="min-w-0">
                                        <LabelChipButton
                                            label={label}
                                            onClick={() => dialogs.openEdit(label)}
                                            ariaLabel={`Edit ${label.labelName}`}
                                            className="hover:opacity-80"
                                        />
                                    </li>
                                ))}
                            </ul>
                        )}

                        <DialogActions>
                            <Button variant="secondary" onClick={close}>
                                Done
                            </Button>
                            <Button onClick={dialogs.openCreate}>
                                <Plus size={16} aria-hidden="true" />
                                New label
                            </Button>
                        </DialogActions>
                    </div>
                )}
            </ReusableModal>

            <ConfirmDialog
                isOpen={labelToDelete !== null}
                title="Delete label"
                message={`Delete "${labelToDelete?.labelName ?? ''}"? It will be removed from all tasks.`}
                isPending={dialogs.isDeleting}
                onConfirm={confirmDelete}
                onCancel={dialogs.cancelDelete}
            />
        </>
    );
}
