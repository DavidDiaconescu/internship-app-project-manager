type FieldLabelProps = {
    htmlFor: string;
    label: string;
    required?: boolean;
};

export function FieldLabel({ htmlFor, label, required = false }: FieldLabelProps) {
    return (
        <label htmlFor={htmlFor} className="text-sm font-medium">
            {label}{' '}
            {required ? (
                <span className="text-red-700">*</span>
            ) : (
                <span className="font-normal text-zinc-500">(optional)</span>
            )}
        </label>
    );
}
