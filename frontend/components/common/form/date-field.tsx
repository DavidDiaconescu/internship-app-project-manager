import { FieldLabel } from '@/components/common/form/field-label';

type DateFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
};

export function DateField({ id, label, value, onChange }: DateFieldProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <FieldLabel htmlFor={id} label={label} />
            <div className="flex items-center gap-2">
                <input
                    id={id}
                    type="date"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    className="h-10 flex-1 rounded-lg border border-zinc-300 px-3 text-sm outline-none transition-colors focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                />
                {value && (
                    <button
                        type="button"
                        onClick={() => onChange('')}
                        className="h-10 rounded-lg px-3 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-teal-900"
                    >
                        Clear
                    </button>
                )}
            </div>
        </div>
    );
}
