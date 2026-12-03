'use client';

import { useState } from 'react';
import { useNameField } from '@/hooks/common/use-name-field';
import { LABEL_NAME_MAX } from '@/lib/common/validation';
import { checkLabelName } from '@/lib/labels/label-name';
import type { Label } from '@/types/labels';

export function useLabelNameField(initialName: string, existingLabels: Label[], excludeLabelId?: number) {
    const nameField = useNameField(initialName, LABEL_NAME_MAX);
    const [similarWarning, setSimilarWarning] = useState<string | null>(null);

    function handleNameChange(value: string) {
        nameField.handleNameChange(value);
        setSimilarWarning(null);
    }

    function validate(): boolean {
        const check = checkLabelName(nameField.name, existingLabels, excludeLabelId);
        if (check.kind === 'error') {
            nameField.setNameError(check.message);
            return false;
        }
        if (check.kind === 'similar' && !similarWarning) {
            setSimilarWarning(check.message);
            return false;
        }
        return true;
    }

    return {
        name: nameField.name,
        nameError: nameField.nameError,
        similarWarning,
        handleNameChange,
        validate,
    };
}
