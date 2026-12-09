'use server';

import { runWithIds, type ActionResult } from '@/lib/common/action-result';
import { startSession, stopSession } from '@/lib/work-sessions/work-sessions.service';

export async function startSessionAction(taskId: number): Promise<ActionResult> {
    return runWithIds([taskId], () => startSession(taskId));
}

export async function stopSessionAction(sessionId: number, note: string): Promise<ActionResult> {
    return runWithIds([sessionId], () => stopSession(sessionId, note));
}
