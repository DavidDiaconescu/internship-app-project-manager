import type { KeyboardEvent } from 'react';
import { FieldLabel } from '@/components/common/form/field-label';
import { FIELD_CLASSES, getFieldStateClasses } from '@/lib/common/field-style';

type TextFieldProps = {
    id: string;
    label: string;
    type?: 'text' | 'email' | 'password';
    autoComplete?: string;
    value: string;
    onChange: (value: string) => void;
    onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
    required?: boolean;
    maxLength?: number;
    placeholder?: string;
    error?: string | null;
};

export function TextField({
    id,
    label,
    type = 'text',
    autoComplete = 'off',
    value,
    onChange,
    onKeyDown,
    required,
    maxLength,
    placeholder,
    error,
}: TextFieldProps) {
    const errorId = `${id}-error`;

    return (
        <div className="flex flex-col gap-1.5">
            <FieldLabel htmlFor={id} label={label} required={required} />
            <input
                id={id}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={onKeyDown}
                maxLength={maxLength}
                autoComplete={autoComplete}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={`h-10 ${FIELD_CLASSES} ${getFieldStateClasses(Boolean(error))}`}
            />
            {error && (
                <p id={errorId} className="text-sm text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}
