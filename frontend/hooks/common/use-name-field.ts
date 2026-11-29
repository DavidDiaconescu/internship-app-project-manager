'use client';

import { useValidatedField } from '@/hooks/common/use-validated-field';
import { NAME_MAX, validateName } from '@/lib/common/validation';

export function useNameField(initialName: string, max: number = NAME_MAX) {
    const field = useValidatedField(initialName, (name) => validateName(name, max));

    return {
        name: field.value,
        nameError: field.error,
        setNameError: field.setError,
        handleNameChange: field.handleChange,
        validate: field.validate,
    };
}
