import { formatDuration } from '@/lib/common/format-duration';

const NO_VALUE = '—';

export function formatMinutesOrDash(minutes: number | null): string {
    return minutes === null ? NO_VALUE : formatDuration(minutes);
}

export function formatPercentOrDash(percent: number | null): string {
    return percent === null ? NO_VALUE : `${percent}%`;
}
