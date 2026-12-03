import { getLabelColor } from '@/lib/labels/label-colors';
import type { Label } from '@/types/labels';

type LabelContentProps = {
    label: Label;
};

export function LabelContent({ label }: LabelContentProps) {
    return (
        <>
            <span
                className="size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: getLabelColor(label.labelColor) }}
                aria-hidden="true"
            />
            <span className="truncate">{label.labelName}</span>
        </>
    );
}
