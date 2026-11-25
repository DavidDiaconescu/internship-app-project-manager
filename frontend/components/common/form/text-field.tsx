import type { KeyboardEvent } from 'react';
import { FieldLabel } from '@/components/common/form/field-label';

type TextFieldProps = {
    id: string;
    label: string;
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
                type="text"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={onKeyDown}
                maxLength={maxLength}
                autoComplete="off"
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                className={`h-10 rounded-lg border px-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:ring-2 ${
                    error
                        ? 'border-red-600 focus:ring-red-100'
                        : 'border-zinc-300 focus:border-teal-700 focus:ring-teal-100'
                }`}
            />
            {error && (
                <p id={errorId} className="text-sm text-red-700">
                    {error}
                </p>
            )}
        </div>
    );
}
