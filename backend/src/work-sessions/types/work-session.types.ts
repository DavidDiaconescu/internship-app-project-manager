import type { UserSummary } from '../../members/types/member.types.js';

export type WorkSessionResponse = {
  sessionId: number;
  taskId: number;
  user: Pick<UserSummary, 'userId' | 'userName'>;
  startedAt: Date;
  endedAt: Date | null;
  durationMinutes: number | null;
  note: string | null;
};

export type ActiveSessionResponse = {
  activeSession:
    (WorkSessionResponse & { taskName: string; projectId: number }) | null;
};
