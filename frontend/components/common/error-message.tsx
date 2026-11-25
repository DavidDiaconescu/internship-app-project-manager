type ErrorMessageProps = {
    message: string | null;
    className?: string;
};

export function ErrorMessage({ message, className = '' }: ErrorMessageProps) {
    if (!message) return null;

    return (
        <p className={`rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 ${className}`} role="alert">
            {message}
        </p>
    );
}
