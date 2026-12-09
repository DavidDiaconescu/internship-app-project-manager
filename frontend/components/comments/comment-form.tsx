'use client';

import type { FormEvent, KeyboardEvent } from 'react';
import { Button } from '@/components/common/button';
import { ErrorMessage } from '@/components/common/error-message';
import { TextareaField } from '@/components/common/form/textarea-field';
import { useActionSubmit } from '@/hooks/common/use-action-submit';
import { useValidatedField } from '@/hooks/common/use-validated-field';
import type { ActionResult } from '@/lib/common/action-result';
import { COMMENT_CONTENT_MAX, validateCommentContent } from '@/lib/common/validation';

type CommentFormProps = {
    id: string;
    label: string;
    initialContent?: string;
    submitLabel: string;
    pendingLabel: string;
    onSubmit: (content: string) => Promise<ActionResult>;
    onSuccess?: () => void;
    onCancel?: () => void;
};

export function CommentForm({
    id,
    label,
    initialContent = '',
    submitLabel,
    pendingLabel,
    onSubmit,
    onSuccess,
    onCancel,
}: CommentFormProps) {
    const content = useValidatedField(initialContent, validateCommentContent);
    const { serverError, isPending, submit } = useActionSubmit(onSubmit, () => {
        content.handleChange('');
        onSuccess?.();
    });

    function send() {
        if (isPending || !content.validate()) return;
        submit(content.value.trim());
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        send();
    }

    function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            send();
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
            <TextareaField
                id={id}
                label={label}
                required
                value={content.value}
                onChange={content.handleChange}
                onKeyDown={handleKeyDown}
                maxLength={COMMENT_CONTENT_MAX}
                rows={3}
                placeholder="Write a comment… (Ctrl+Enter to send)"
                error={content.error}
            />
            <ErrorMessage message={serverError} />
            <div className="flex justify-end gap-2">
                {onCancel && (
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                )}
                <Button type="submit" disabled={isPending} aria-busy={isPending}>
                    {isPending ? pendingLabel : submitLabel}
                </Button>
            </div>
        </form>
    );
}
