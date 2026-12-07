const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const APP_TIME_ZONE = 'Europe/Bucharest';

const partsFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: APP_TIME_ZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
});

type DateParts = { year: string; month: string; day: string; hour: string; minute: string };

function getParts(date: Date): DateParts {
    const parts = Object.fromEntries(partsFormatter.formatToParts(date).map((part) => [part.type, part.value]));
    return { year: parts.year, month: parts.month, day: parts.day, hour: parts.hour, minute: parts.minute };
}

export function formatDate(isoDate: string, options: { withTime?: boolean } = {}): string {
    const parts = getParts(new Date(isoDate));
    const day = `${Number(parts.day)} ${MONTHS[Number(parts.month) - 1]} ${parts.year}`;

    if (!options.withTime) return day;

    return `${day}, ${parts.hour}:${parts.minute}`;
}

export function formatShortDate(isoDate: string): string {
    const parts = getParts(new Date(isoDate));
    return `${Number(parts.day)} ${MONTHS[Number(parts.month) - 1]}`;
}

export function getDateTimeParts(isoDate: string): { date: string; time: string } {
    const parts = getParts(new Date(isoDate));
    return { date: `${parts.day}.${parts.month}.${parts.year}`, time: `${parts.hour}:${parts.minute}` };
}

export function formatDateTime(isoDate: string): string {
    const { date, time } = getDateTimeParts(isoDate);
    return `${date}, ${time}`;
}

export function getTodayIsoDate(now: Date = new Date()): string {
    const parts = getParts(now);
    return `${parts.year}-${parts.month}-${parts.day}`;
}
