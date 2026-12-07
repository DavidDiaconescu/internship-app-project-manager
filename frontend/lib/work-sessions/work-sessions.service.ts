import { getJson, sendJson } from '@/lib/common/api';
import type { ActiveSessionResponse, WorkSession } from '@/types/work-sessions';

export function startSession(taskId: number): Promise<WorkSession> {
    return sendJson(`/tasks/${taskId}/sessions/start`, 'POST', {});
}

export function stopSession(sessionId: number, note: string): Promise<WorkSession> {
    return sendJson(`/sessions/${sessionId}/stop`, 'PATCH', { note });
}

export function listTaskSessions(taskId: number): Promise<WorkSession[]> {
    return getJson(`/tasks/${taskId}/sessions`);
}

export function getActiveSession(): Promise<ActiveSessionResponse> {
    return getJson('/sessions/active');
}
