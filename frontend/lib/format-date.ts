// NEW: one date formatter for the whole app (moved out of ProjectCard).
// timeZone 'UTC' makes the server render and the browser render print the same text,
// so a date near midnight can't cause a hydration mismatch (the server's time zone may differ from the browser's)
export function formatDate(isoDate: string, options: { withTime?: boolean } = {}): string {
    return new Date(isoDate).toLocaleString('en-GB', {
        timeZone: 'UTC',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        ...(options.withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    });
}
