'use client';

import { useState, useTransition } from 'react';
import type { ActionResult } from '@/lib/common/action-result';

type FormState<T> = { mode: 'closed' } | { mode: 'create' } | { mode: 'edit'; item: T };

export function useEntityDialogs<T>() {
    const [formState, setFormState] = useState<FormState<T>>({ mode: 'closed' });
    const [formError, setFormError] = useState<string | null>(null);
    const [itemToDelete, setItemToDelete] = useState<T | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [isDeleting, startDeleteTransition] = useTransition();

    const editingItem = formState.mode === 'edit' ? formState.item : null;

    function openCreate() {
        setFormState({ mode: 'create' });
        setFormError(null);
    }

    function openEdit(item: T) {
        setFormState({ mode: 'edit', item });
        setFormError(null);
    }

    function closeForm() {
        setFormState({ mode: 'closed' });
        setFormError(null);
    }

    async function submitForm(save: (editingItem: T | null) => Promise<ActionResult>): Promise<void> {
        const result = await save(editingItem);
        if (result.error) {
            setFormError(result.error);
            return;
        }
        closeForm();
    }

    function requestDelete(item: T) {
        setDeleteError(null);
        setItemToDelete(item);
    }

    function clearDeleteError() {
        setDeleteError(null);
    }

    function cancelDelete() {
        setItemToDelete(null);
    }

    function confirmDelete(remove: (item: T) => Promise<ActionResult>) {
        if (itemToDelete === null) return;
        const item = itemToDelete;

        startDeleteTransition(async () => {
            const result = await remove(item);
            setItemToDelete(null);
            if (result.error) {
                setDeleteError(result.error);
            }
        });
    }

    return {
        isFormOpen: formState.mode !== 'closed',
        editingItem,
        formError,
        openCreate,
        openEdit,
        closeForm,
        submitForm,
        itemToDelete,
        deleteError,
        isDeleting,
        requestDelete,
        cancelDelete,
        confirmDelete,
        clearDeleteError,
    };
}
