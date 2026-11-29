type WarningMessageProps = {
    message: string | null;
};

export function WarningMessage({ message }: WarningMessageProps) {
    if (!message) return null;

    return <p className="text-sm text-amber-800">{message}</p>;
}
