const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function pad(value: number): string {
    return String(value).padStart(2, '0');
}

export function formatDate(isoDate: string, options: { withTime?: boolean } = {}): string {
    const date = new Date(isoDate);
    const day = `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

    if (!options.withTime) return day;

    return `${day}, ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
}
