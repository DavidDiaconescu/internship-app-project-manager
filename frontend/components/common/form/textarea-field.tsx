import { FieldLabel } from '@/components/common/form/field-label';

type TextareaFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    maxLength: number;
    rows?: number;
    placeholder?: string;
};

export function TextareaField({ id, label, value, onChange, maxLength, rows = 4, placeholder }: TextareaFieldProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between">
                <FieldLabel htmlFor={id} label={label} />
                <span className="text-xs text-zinc-500">
                    {value.length} / {maxLength}
                </span>
            </div>
            <textarea
                id={id}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                maxLength={maxLength}
                rows={rows}
                placeholder={placeholder}
                className="resize-y rounded-lg border border-zinc-300 px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            />
        </div>
    );
}
