'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { FormActions } from '@/components/common/form/form-actions';
import { TextField } from '@/components/common/form/text-field';
import { ErrorMessage } from '@/components/common/error-message';
import { WarningMessage } from '@/components/common/warning-message';
import { TextButton } from '@/components/common/text-button';
import { ColorPicker } from '@/components/labels/color-picker';
import { LABEL_NAME_MAX } from '@/lib/common/validation';
import { isLabelColor } from '@/lib/labels/label-colors';
import { useLabelNameField } from '@/hooks/labels/use-label-name-field';
import { DEFAULT_LABEL_COLOR, type Label, type LabelColor, type LabelFormValues } from '@/types/labels';

type LabelFormProps = {
    label?: Label | null;
    existingLabels: Label[];
    error: string | null;
    onClose: () => void;
    onSubmit: (values: LabelFormValues) => Promise<void>;
    onDelete?: () => void;
};

export function LabelForm({ label, existingLabels, error, onClose, onSubmit, onDelete }: LabelFormProps) {
    const isEdit = Boolean(label);

    const nameField = useLabelNameField(label?.labelName ?? '', existingLabels, label?.labelId);
    const [color, setColor] = useState<LabelColor>(
        label && isLabelColor(label.labelColor) ? label.labelColor : DEFAULT_LABEL_COLOR,
    );
    const [isPending, startTransition] = useTransition();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!nameField.validate()) return;

        startTransition(async () => {
            await onSubmit({ labelName: nameField.name.trim(), labelColor: color });
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-5">
            <TextField
                id="label-name"
                label="Name"
                required
                value={nameField.name}
                onChange={nameField.handleNameChange}
                maxLength={LABEL_NAME_MAX}
                placeholder="Bug"
                error={nameField.nameError}
            />
            <WarningMessage message={nameField.similarWarning} />
            <ColorPicker value={color} onChange={setColor} />
            <ErrorMessage message={error} />
            {onDelete && (
                <TextButton variant="danger" onClick={onDelete} className="self-start">
                    Delete label
                </TextButton>
            )}
            <FormActions
                submitLabel={isEdit ? 'Save changes' : 'Create label'}
                isPending={isPending}
                onCancel={onClose}
            />
        </form>
    );
}
