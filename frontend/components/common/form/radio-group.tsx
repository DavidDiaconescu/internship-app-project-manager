type RadioGroupProps<T extends string> = {
    legend: string;
    name: string;
    options: { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
};

export function RadioGroup<T extends string>({ legend, name, options, value, onChange }: RadioGroupProps<T>) {
    return (
        <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-medium">{legend}</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className={`flex h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition-colors ${
                            value === option.value
                                ? 'border-teal-700 bg-teal-50 text-teal-900'
                                : 'border-zinc-300 hover:bg-zinc-50'
                        }`}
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
        </fieldset>
    );
}
