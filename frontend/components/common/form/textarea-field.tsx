import { FieldLabel } from '@/components/common/form/field-label';
import { FIELD_CLASSES, getFieldStateClasses } from '@/lib/common/field-style';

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
                className={`resize-y py-2.5 ${FIELD_CLASSES} ${getFieldStateClasses()}`}
            />
        </div>
    );
}
