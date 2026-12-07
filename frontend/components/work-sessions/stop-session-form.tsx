'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/common/button';
import { DialogActions } from '@/components/common/dialog-actions';
import { ErrorMessage } from '@/components/common/error-message';
import { TextareaField } from '@/components/common/form/textarea-field';
import { useActionSubmit } from '@/hooks/common/use-action-submit';
import { SESSION_NOTE_MAX } from '@/lib/common/validation';
import { stopSessionAction } from '@/lib/work-sessions/work-sessions.actions';

type StopSessionFormProps = {
    sessionId: number;
    onClose: () => void;
};

export function StopSessionForm({ sessionId, onClose }: StopSessionFormProps) {
    const [note, setNote] = useState('');
    const { serverError, isPending, submit } = useActionSubmit(
        (value: string) => stopSessionAction(sessionId, value),
        onClose,
    );

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        submit(note.trim());
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 px-5 py-4">
            <TextareaField
                id="session-note"
                label="Note"
                value={note}
                onChange={setNote}
                maxLength={SESSION_NOTE_MAX}
                rows={3}
                placeholder="e.g. Finished the layout, started on the API calls"
            />
            <ErrorMessage message={serverError} />
            <DialogActions>
                <Button variant="secondary" onClick={onClose}>
                    Cancel
                </Button>
                <Button type="submit" variant="danger" disabled={isPending} aria-busy={isPending}>
                    {isPending ? 'Stopping…' : 'Stop timer'}
                </Button>
            </DialogActions>
        </form>
    );
}
