export const APP_TIME_ZONE = 'Europe/Bucharest';

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * MINUTE_MS;

const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: APP_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function toAppDate(date: Date): string {
  return dateFormatter.format(date);
}

export function getWeekStart(appDate: string): string {
  const day = new Date(`${appDate}T00:00:00Z`);
  const daysSinceMonday = (day.getUTCDay() + 6) % 7;
  return new Date(day.getTime() - daysSinceMonday * DAY_MS)
    .toISOString()
    .slice(0, 10);
}

export function addDays(appDate: string, days: number): string {
  const day = new Date(`${appDate}T00:00:00Z`);
  return new Date(day.getTime() + days * DAY_MS).toISOString().slice(0, 10);
}

export function daysBetween(fromDate: string, toDate: string): number {
  const from = new Date(`${fromDate}T00:00:00Z`);
  const to = new Date(`${toDate}T00:00:00Z`);
  return (to.getTime() - from.getTime()) / DAY_MS;
}

export function minutesBetween(start: Date, end: Date): number {
  return (end.getTime() - start.getTime()) / MINUTE_MS;
}

export function durationMinutes(
  start: Date | null,
  end: Date | null,
): number | null {
  if (!start || !end) return null;
  return minutesBetween(start, end);
}
