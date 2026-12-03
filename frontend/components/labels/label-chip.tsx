import { LabelContent } from '@/components/labels/label-content';
import { getLabelColorStyle } from '@/lib/labels/label-colors';
import type { Label } from '@/types/labels';

type LabelChipProps = {
    label: Label;
};

export function LabelChip({ label }: LabelChipProps) {
    return (
        <span
            className="inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium text-zinc-800"
            style={getLabelColorStyle(label.labelColor)}
        >
            <LabelContent label={label} />
        </span>
    );
}
