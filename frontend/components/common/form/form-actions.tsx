import { Button } from '@/components/common/button';
import { DialogActions } from '@/components/common/dialog-actions';

type FormActionsProps = {
    submitLabel: string;
    isPending: boolean;
    onCancel: () => void;
};

export function FormActions({ submitLabel, isPending, onCancel }: FormActionsProps) {
    return (
        <DialogActions>
            <Button variant="secondary" onClick={onCancel}>
                Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
                {isPending ? 'Saving…' : submitLabel}
            </Button>
        </DialogActions>
    );
}
