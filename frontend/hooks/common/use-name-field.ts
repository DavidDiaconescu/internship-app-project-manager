'use client';

import { useState } from 'react';
import { NAME_MAX, validateName } from '@/lib/common/validation';

export function useNameField(initialName: string, max: number = NAME_MAX) {
    const [name, setName] = useState(initialName);
    const [nameError, setNameError] = useState<string | null>(null);

    function handleNameChange(value: string) {
        setName(value);
        setNameError(null);
    }

    function validate(): boolean {
        const error = validateName(name, max);
        setNameError(error);
        return error === null;
    }

    return { name, nameError, setNameError, handleNameChange, validate };
}
