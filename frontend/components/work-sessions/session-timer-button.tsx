'use client';

import { Play, Square } from 'lucide-react';
import { Button } from '@/components/common/button';
import { ErrorMessage } from '@/components/common/error-message';
import { useActionSubmit } from '@/hooks/common/use-action-submit';
import { useActiveSession } from '@/hooks/work-sessions/use-active-session';
import { isTaskDone } from '@/lib/tasks/task-status';
import { startSessionAction } from '@/lib/work-sessions/work-sessions.actions';
import type { Task } from '@/types/tasks';

type SessionTimerButtonProps = {
    task: Task;
    isStartAllowed: boolean;
};

export function SessionTimerButton({ task, isStartAllowed }: SessionTimerButtonProps) {
    const { activeSession, requestStop } = useActiveSession();
    const { serverError, isPending, submit } = useActionSubmit(startSessionAction);
    const isRunningHere = activeSession?.taskId === task.taskId;

    if (isRunningHere) {
        return (
            <Button variant="danger" size="sm" onClick={requestStop} aria-label={`Stop timer on ${task.taskName}`}>
                <Square size={14} aria-hidden="true" />
                Stop
            </Button>
        );
    }

    if (!isStartAllowed || isTaskDone(task.taskStatus)) return null;

    return (
        <div className="flex flex-col items-end gap-1">
            <Button
                variant="outline"
                size="sm"
                onClick={() => submit(task.taskId)}
                disabled={isPending}
                aria-busy={isPending}
                aria-label={`Start timer on ${task.taskName}`}
            >
                <Play size={14} aria-hidden="true" />
                {isPending ? 'Starting…' : 'Start'}
            </Button>
            <ErrorMessage message={serverError} className="max-w-64 text-xs" />
        </div>
    );
}
