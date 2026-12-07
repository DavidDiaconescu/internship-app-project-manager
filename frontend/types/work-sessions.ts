import type { UserSummary } from '@/types/auth';

export type WorkSession = {
    sessionId: number;
    taskId: number;
    user: Pick<UserSummary, 'userId' | 'userName'>;
    startedAt: string;
    endedAt: string | null;
    durationMinutes: number | null;
    note: string | null;
};

export type ActiveSession = WorkSession & {
    taskName: string;
    projectId: number;
};

export type TaskTimeLog = {
    taskId: number;
    sessions: WorkSession[] | null;
};

export type ActiveSessionResponse = {
    activeSession: ActiveSession | null;
};
