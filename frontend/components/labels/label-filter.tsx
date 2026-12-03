import { TextButton } from '@/components/common/text-button';
import { LabelChipButton } from '@/components/labels/label-chip-button';
import { toggleId } from '@/lib/common/ids';
import type { Label } from '@/types/labels';

type LabelFilterProps = {
    labels: Label[];
    selectedIds: number[];
    onChange: (selectedIds: number[]) => void;
};

export function LabelFilter({ labels, selectedIds, onChange }: LabelFilterProps) {
    if (labels.length === 0) return null;

    return (
        <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto sm:flex-1">
            <span id="label-filter-title" className="shrink-0 text-xs font-medium text-zinc-500">
                Filter:
            </span>
            <div
                role="group"
                aria-labelledby="label-filter-title"
                className="flex min-w-0 flex-1 gap-2 overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 px-1.5 pt-1.5 pb-3 [scrollbar-width:thin]"
            >
                {labels.map((label) => {
                    const isSelected = selectedIds.includes(label.labelId);

                    return (
                        <LabelChipButton
                            key={label.labelId}
                            label={label}
                            onClick={() => onChange(toggleId(selectedIds, label.labelId))}
                            isPressed={isSelected}
                            className={`${isSelected || selectedIds.length === 0 ? '' : 'opacity-50 hover:opacity-80'} ${
                                isSelected ? 'ring-2 ring-teal-700' : ''
                            }`}
                        />
                    );
                })}
            </div>
            {selectedIds.length > 0 && (
                <TextButton size="xs" onClick={() => onChange([])}>
                    Clear
                </TextButton>
            )}
        </div>
    );
}
