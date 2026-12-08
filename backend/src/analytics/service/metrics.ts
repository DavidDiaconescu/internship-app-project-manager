import {
  addDays,
  durationMinutes,
  getWeekStart,
  toAppDate,
} from '../../common/dates/app-dates.js';
import type {
  AnalyticsPeriod,
  DateRange,
  WeeklyCount,
} from '../types/analytics.types.js';

const DAYS_PER_WEEK = 7;

type TimedEntry = { startedAt: Date; endedAt: Date | null };

export function average(values: number[]): number | null {
  if (values.length === 0) return null;
  return Math.round(
    values.reduce((sum, value) => sum + value, 0) / values.length,
  );
}

export function percent(part: number, total: number): number | null {
  if (total === 0) return null;
  return Math.round((part / total) * 100);
}

export function isInPeriod(date: Date, { from, to }: AnalyticsPeriod): boolean {
  const day = toAppDate(date);
  return (!from || day >= from) && (!to || day <= to);
}

export function toSearchRange({ from, to }: AnalyticsPeriod): DateRange {
  return {
    start: from ? new Date(`${addDays(from, -1)}T00:00:00Z`) : undefined,
    end: to ? new Date(`${addDays(to, 1)}T00:00:00Z`) : undefined,
  };
}

export function divide(total: number, count: number): number | null {
  if (count === 0) return null;
  return Math.round(total / count);
}

export function sumMinutes(entries: TimedEntry[]): number {
  return entries.reduce(
    (sum, entry) =>
      sum + (durationMinutes(entry.startedAt, entry.endedAt) ?? 0),
    0,
  );
}

export function startedInPeriod<T extends TimedEntry>(
  entries: T[],
  period: AnalyticsPeriod,
): T[] {
  return entries.filter((entry) => isInPeriod(entry.startedAt, period));
}

export function onlyNumbers(values: (number | null)[]): number[] {
  return values.filter((value): value is number => value !== null);
}

export function countPerWeek(
  dates: Date[],
  period: AnalyticsPeriod,
): WeeklyCount[] {
  const counts = new Map<string, number>();
  for (const date of dates) {
    const week = getWeekStart(toAppDate(date));
    counts.set(week, (counts.get(week) ?? 0) + 1);
  }

  const weeks = [...counts.keys()].sort();
  const firstWeek = period.from ? getWeekStart(period.from) : weeks[0];
  const lastWeek = period.to
    ? getWeekStart(period.to)
    : weeks[weeks.length - 1];
  if (!firstWeek || !lastWeek) return [];

  const result: WeeklyCount[] = [];
  for (
    let week = firstWeek;
    week <= lastWeek;
    week = addDays(week, DAYS_PER_WEEK)
  ) {
    result.push({ weekStart: week, count: counts.get(week) ?? 0 });
  }
  return result;
}
