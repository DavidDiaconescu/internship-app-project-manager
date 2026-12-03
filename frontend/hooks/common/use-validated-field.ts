'use client';

import { useState } from 'react';

export type ValidatedField = ReturnType<typeof useValidatedField>;

export function validateAll(fields: Pick<ValidatedField, 'validate'>[]): boolean {
    return fields.map((field) => field.validate()).every(Boolean);
}

export function useValidatedField(initialValue: string, validateValue: (value: string) => string | null) {
    const [value, setValue] = useState(initialValue);
    const [error, setError] = useState<string | null>(null);

    function handleChange(nextValue: string) {
        setValue(nextValue);
        setError(null);
    }

    function validate(): boolean {
        const nextError = validateValue(value);
        setError(nextError);
        return nextError === null;
    }

    return { value, error, setError, handleChange, validate };
}
