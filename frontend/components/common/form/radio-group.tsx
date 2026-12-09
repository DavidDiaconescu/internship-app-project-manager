import { useId } from 'react';
import { getOptionClasses } from '@/lib/common/option-style';

type RadioGroupProps<T extends string> = {
    legend: string;
    name: string;
    options: { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
    isDisabled?: boolean;
    hint?: string;
};

export function RadioGroup<T extends string>({
    legend,
    name,
    options,
    value,
    onChange,
    isDisabled = false,
    hint,
}: RadioGroupProps<T>) {
    const hintId = useId();

    return (
        <fieldset
            className={`flex flex-col gap-2 ${isDisabled ? 'opacity-60' : ''}`}
            disabled={isDisabled}
            aria-describedby={hint ? hintId : undefined}
        >
            <legend className="mb-2 text-sm font-medium">{legend}</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={`flex h-11 items-center ${isDisabled ? 'cursor-not-allowed' : 'cursor-pointer'} gap-2 rounded-lg border px-3 text-sm transition-colors ${getOptionClasses(
                            value === option.value,
                        )}`}
                    >
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                            className="accent-teal-800"
                        />
                        {option.label}
                    </label>
                ))}
            </div>
            {hint && (
                <p id={hintId} className="text-sm text-zinc-500">
                    {hint}
                </p>
            )}
        </fieldset>
    );
}
