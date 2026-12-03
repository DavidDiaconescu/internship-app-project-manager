import { LABEL_NAME_MAX, validateName } from '@/lib/common/validation';
import type { Label } from '@/types/labels';

export type LabelNameCheck = { kind: 'ok' } | { kind: 'error'; message: string } | { kind: 'similar'; message: string };

export function checkLabelName(name: string, labels: Label[], excludeLabelId?: number): LabelNameCheck {
    const validationError = validateName(name, LABEL_NAME_MAX);
    if (validationError) return { kind: 'error', message: validationError };

    const trimmed = name.trim();
    const similar = labels.find(
        (label) =>
            label.labelId !== excludeLabelId && label.labelName.toLocaleLowerCase() === trimmed.toLocaleLowerCase(),
    );

    if (!similar) return { kind: 'ok' };

    if (similar.labelName === trimmed) {
        return { kind: 'error', message: `A label named "${trimmed}" already exists.` };
    }

    return {
        kind: 'similar',
        message: `A label named "${similar.labelName}" already exists. Submit again to create "${trimmed}" anyway.`,
    };
}
