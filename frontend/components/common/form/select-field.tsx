import { SELECT_CLASSES } from '@/lib/common/field-style';

type SelectFieldProps = {
    label: string;
    value: string;
    options: { value: string; label: string }[];
    onChange: (value: string) => void;
};

export function SelectField({ label, value, options, onChange }: SelectFieldProps) {
    return (
        <label className="flex items-center gap-2 text-sm">
            <span className="text-zinc-600">{label}</span>
            <select value={value} onChange={(event) => onChange(event.target.value)} className={SELECT_CLASSES}>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
