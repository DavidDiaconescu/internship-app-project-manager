'use client';

import { useState, useTransition } from 'react';
import type { ActionResult } from '@/lib/common/action-result';

export function useActionSubmit<T>(action: (values: T) => Promise<ActionResult>, onSuccess?: (values: T) => void) {
    const [serverError, setServerError] = useState<string | null>(null);
    const [submittedValues, setSubmittedValues] = useState<T | null>(null);
    const [isPending, startTransition] = useTransition();

    function submit(values: T) {
        setServerError(null);
        setSubmittedValues(values);
        startTransition(async () => {
            const result = await action(values);
            if (result.error) {
                setServerError(result.error);
                return;
            }
            onSuccess?.(values);
        });
    }

    function clearError() {
        setServerError(null);
    }

    return { serverError, isPending, pendingValues: isPending ? submittedValues : null, submit, clearError };
}
