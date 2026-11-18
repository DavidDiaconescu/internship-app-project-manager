// UTC: same date on server and browser
export function formatDate(isoDate: string, options: { withTime?: boolean } = {}): string {
    return new Date(isoDate).toLocaleString('en-GB', {
        timeZone: 'UTC',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        ...(options.withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    });
}
