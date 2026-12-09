import { formatDateTime, getDateTimeParts } from '@/lib/common/format-date';
import type { WorkSession } from '@/types/work-sessions';

export function formatSessionRange(session: WorkSession): string {
    const start = getDateTimeParts(session.startedAt);
    if (!session.endedAt) return `${start.date}, ${start.time} – now`;

    const end = getDateTimeParts(session.endedAt);
    if (end.date !== start.date) return `${start.date}, ${start.time} – ${formatDateTime(session.endedAt)}`;
    return `${start.date}, ${start.time} – ${end.time}`;
}

export function getTotalMinutes(sessions: WorkSession[]): number {
    return sessions.reduce((total, session) => total + (session.durationMinutes ?? 0), 0);
}
