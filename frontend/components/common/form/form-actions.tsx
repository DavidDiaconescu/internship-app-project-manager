import { Button } from '@/components/common/button';

type FormActionsProps = {
    submitLabel: string;
    isPending: boolean;
    onCancel: () => void;
};

export function FormActions({ submitLabel, isPending, onCancel }: FormActionsProps) {
    return (
        <div className="flex justify-end gap-2 border-t border-zinc-100 pt-4">
            <Button variant="secondary" onClick={onCancel}>
                Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
                {isPending ? 'Saving…' : submitLabel}
            </Button>
        </div>
    );
}
