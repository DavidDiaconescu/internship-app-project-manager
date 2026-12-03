import { Check } from 'lucide-react';
import { LABEL_COLORS, LABEL_COLOR_NAMES, type LabelColor } from '@/types/labels';

type ColorPickerProps = {
    value: LabelColor;
    onChange: (value: LabelColor) => void;
};

export function ColorPicker({ value, onChange }: ColorPickerProps) {
    return (
        <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-medium">Color</legend>
            <div className="flex flex-wrap gap-2">
                {LABEL_COLORS.map((color) => {
                    const isSelected = value === color;

                    return (
                        <label
                            key={color}
                            title={LABEL_COLOR_NAMES[color]}
                            className={`flex size-8 cursor-pointer items-center justify-center rounded-full ring-offset-2 has-focus-visible:ring-2 has-focus-visible:ring-teal-700 ${
                                isSelected ? 'ring-2 ring-zinc-900' : ''
                            }`}
                            style={{ backgroundColor: color }}
                        >
                            <input
                                type="radio"
                                name="label-color"
                                value={color}
                                checked={isSelected}
                                onChange={() => onChange(color)}
                                className="sr-only"
                            />
                            <span className="sr-only">{LABEL_COLOR_NAMES[color]}</span>
                            {isSelected && <Check size={16} className="text-white" aria-hidden="true" />}
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
