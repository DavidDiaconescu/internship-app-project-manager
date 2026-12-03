import { LabelChip } from '@/components/labels/label-chip';
import type { Label } from '@/types/labels';

type LabelChipButtonProps = {
    label: Label;
    onClick: () => void;
    ariaLabel?: string;
    isPressed?: boolean;
    className?: string;
};

export function LabelChipButton({ label, onClick, ariaLabel, isPressed, className = '' }: LabelChipButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={ariaLabel}
            aria-pressed={isPressed}
            className={`inline-flex max-w-48 shrink-0 rounded-full transition-opacity focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-teal-900 ${className}`}
        >
            <LabelChip label={label} />
        </button>
    );
}
