import type { KeyboardEvent } from 'react';
import { FieldLabel } from '@/components/common/form/field-label';
import { FIELD_CLASSES, getFieldStateClasses } from '@/lib/common/field-style';

type TextareaFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
    maxLength: number;
    rows?: number;
    placeholder?: string;
    required?: boolean;
    error?: string | null;
};

export function TextareaField({
    id,
    label,
    value,
    onChange,
    onKeyDown,
    maxLength,
    rows = 4,
    placeholder,
    required,
    error,
}: TextareaFieldProps) {
    const errorId = `${id}-error`;

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between">
                <FieldLabel htmlFor={id} label={label} required={required} />
                <span className="text-xs text-zinc-500">
                    {value.length} / {maxLength}
                </span>
            </div>
            <textarea
                id={id}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={onKeyDown}
                maxLength={maxLength}
                rows={rows}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={`resize-y py-2.5 ${FIELD_CLASSES} ${getFieldStateClasses(Boolean(error))}`}
            />
            {error && (
                <p id={errorId} className="text-sm text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}
