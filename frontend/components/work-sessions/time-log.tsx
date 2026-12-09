import { Avatar } from '@/components/common/avatar';
import { Badge } from '@/components/common/badge';
import { formatDuration } from '@/lib/common/format-duration';
import { formatSessionRange, getTotalMinutes } from '@/lib/work-sessions/session-time';
import type { WorkSession } from '@/types/work-sessions';

type TimeLogProps = {
    taskName: string;
    sessions: WorkSession[] | null;
    isLoading: boolean;
};

export function TimeLog({ taskName, sessions, isLoading }: TimeLogProps) {
    return (
        <section className="mt-3 border-t border-zinc-200 pt-3" aria-label={`Time log of ${taskName}`}>
            <TimeLogContent sessions={sessions} isLoading={isLoading} />
        </section>
    );
}

function TimeLogContent({ sessions, isLoading }: Omit<TimeLogProps, 'taskName'>) {
    if (isLoading) {
        return (
            <p className="text-sm text-zinc-500" role="status">
                Loading time log…
            </p>
        );
    }

    if (sessions === null) {
        return (
            <p className="text-sm text-red-700" role="alert">
                The time log could not be loaded.
            </p>
        );
    }

    if (sessions.length === 0) {
        return <p className="text-sm text-zinc-500">No time logged yet. Use Start to track your work.</p>;
    }

    return (
        <div className="flex flex-col gap-2">
            <p className="text-sm text-zinc-700">
                Total <span className="font-semibold">{formatDuration(getTotalMinutes(sessions))}</span> ·{' '}
                {sessions.length} {sessions.length === 1 ? 'session' : 'sessions'}
            </p>
            <ul className="flex flex-col divide-y divide-zinc-200">
                {sessions.map((session) => (
                    <li key={session.sessionId} className="flex gap-3 py-2">
                        <Avatar user={session.user} />
                        <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="text-sm font-medium text-zinc-900">{session.user.userName}</span>
                                <span className="text-xs text-zinc-500">{formatSessionRange(session)}</span>
                                <Badge
                                    className={
                                        session.durationMinutes === null
                                            ? 'bg-amber-50 text-amber-800'
                                            : 'bg-zinc-100 text-zinc-700'
                                    }
                                >
                                    {session.durationMinutes === null
                                        ? 'Running'
                                        : formatDuration(session.durationMinutes)}
                                </Badge>
                            </div>
                            {session.note && (
                                <p className="mt-1 text-sm break-words whitespace-pre-line text-zinc-600">
                                    {session.note}
                                </p>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
