'use client';

import { useState, useTransition, type KeyboardEvent } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/common/button';
import { DialogActions } from '@/components/common/dialog-actions';
import { ErrorMessage } from '@/components/common/error-message';
import { WarningMessage } from '@/components/common/warning-message';
import { TextField } from '@/components/common/form/text-field';
import { TextButton } from '@/components/common/text-button';
import { ColorPicker } from '@/components/labels/color-picker';
import { LabelContent } from '@/components/labels/label-content';
import { toggleId } from '@/lib/common/ids';
import { LABEL_NAME_MAX } from '@/lib/common/validation';
import { getLabelColorStyle } from '@/lib/labels/label-colors';
import { useLabelNameField } from '@/hooks/labels/use-label-name-field';
import type { CreateLabelResult } from '@/lib/labels/labels.actions';
import { DEFAULT_LABEL_COLOR, type Label, type LabelColor, type LabelFormValues } from '@/types/labels';

type LabelPickerProps = {
    labels: Label[];
    value: number[];
    onChange: (value: number[]) => void;
    onCreateLabel: (values: LabelFormValues) => Promise<CreateLabelResult>;
    isCreateAllowed: boolean;
    isDisabled?: boolean;
};

export function LabelPicker({
    labels,
    value,
    onChange,
    onCreateLabel,
    isCreateAllowed,
    isDisabled = false,
}: LabelPickerProps) {
    const [isCreating, setIsCreating] = useState(false);

    async function handleCreate(values: LabelFormValues): Promise<string | null> {
        const result = await onCreateLabel(values);
        if (result.error || !result.label) {
            return result.error ?? 'The label could not be created.';
        }
        onChange([...value, result.label.labelId]);
        setIsCreating(false);
        return null;
    }

    return (
        <fieldset className="flex flex-col gap-2" disabled={isDisabled}>
            <legend className="mb-2 text-sm font-medium">
                Labels <span className="font-normal text-zinc-500">(optional)</span>
            </legend>

            {labels.length === 0 && !isCreating && (
                <p className="text-sm text-zinc-500">This project has no labels yet.</p>
            )}

            {labels.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {labels.map((label) => {
                        const isChecked = value.includes(label.labelId);

                        return (
                            <label
                                key={label.labelId}
                                className={`flex min-w-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs leading-6 font-medium text-zinc-800 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-teal-100 ${
                                    isDisabled ? 'cursor-not-allowed opacity-60' : ''
                                }`}
                                style={getLabelColorStyle(label.labelColor, isChecked)}
                            >
                                <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => onChange(toggleId(value, label.labelId))}
                                    className="mr-0.5 accent-teal-800"
                                />
                                <LabelContent label={label} />
                            </label>
                        );
                    })}
                </div>
            )}

            {isDisabled && <p className="text-sm text-zinc-500">Labels can&apos;t be changed on done tasks.</p>}

            {!isDisabled &&
                isCreateAllowed &&
                (isCreating ? (
                    <NewLabelFields labels={labels} onCreate={handleCreate} onCancel={() => setIsCreating(false)} />
                ) : (
                    <TextButton variant="accent" onClick={() => setIsCreating(true)} className="self-start">
                        <Plus size={14} aria-hidden="true" />
                        New label
                    </TextButton>
                ))}
        </fieldset>
    );
}

type NewLabelFieldsProps = {
    labels: Label[];
    onCreate: (values: LabelFormValues) => Promise<string | null>;
    onCancel: () => void;
};

function NewLabelFields({ labels, onCreate, onCancel }: NewLabelFieldsProps) {
    const nameField = useLabelNameField('', labels);
    const [color, setColor] = useState<LabelColor>(DEFAULT_LABEL_COLOR);
    const [createError, setCreateError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    function create() {
        if (isPending || !nameField.validate()) return;

        startTransition(async () => {
            setCreateError(await onCreate({ labelName: nameField.name.trim(), labelColor: color }));
        });
    }

    function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
        if (event.key === 'Enter') {
            event.preventDefault();
            create();
        }
    }

    return (
        <div className="flex flex-col gap-4 rounded-lg border border-zinc-200 bg-zinc-50 p-3">
            <TextField
                id="new-label-name"
                label="New label"
                required
                value={nameField.name}
                onChange={nameField.handleNameChange}
                onKeyDown={handleKeyDown}
                maxLength={LABEL_NAME_MAX}
                placeholder="Urgent"
                error={nameField.nameError}
            />
            <WarningMessage message={nameField.similarWarning} />
            <ColorPicker value={color} onChange={setColor} />
            <ErrorMessage message={createError} />
            <DialogActions hasDivider={false}>
                <Button variant="secondary" onClick={onCancel}>
                    Cancel
                </Button>
                <Button onClick={create} disabled={isPending}>
                    {isPending ? 'Adding…' : 'Add label'}
                </Button>
            </DialogActions>
        </div>
    );
}
