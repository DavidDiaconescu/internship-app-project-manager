'use client';

import { Square, Timer } from 'lucide-react';
import { Button } from '@/components/common/button';
import { useNow } from '@/hooks/common/use-now';
import { useActiveSession } from '@/hooks/work-sessions/use-active-session';
import { getDateTimeParts } from '@/lib/common/format-date';
import { formatDuration, minutesSince } from '@/lib/common/format-duration';

export function ActiveSessionBar() {
    const { activeSession, requestStop } = useActiveSession();
    const now = useNow();
    if (!activeSession) return null;

    const elapsed = now === null ? null : formatDuration(minutesSince(activeSession.startedAt, now));

    return (
        <section className="border-b border-amber-200 bg-amber-50" aria-label="Running timer">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
                <p className="flex min-w-0 items-center gap-2 text-sm text-amber-900">
                    <Timer size={16} aria-hidden="true" className="shrink-0" />
                    <span className="truncate">
                        Working on <span className="font-semibold">{activeSession.taskName}</span>
                        {elapsed && ` · ${elapsed}`} · started {getDateTimeParts(activeSession.startedAt).time}
                    </span>
                </p>
                <Button variant="danger" size="sm" onClick={requestStop}>
                    <Square size={14} aria-hidden="true" />
                    Stop
                </Button>
            </div>
        </section>
    );
}
