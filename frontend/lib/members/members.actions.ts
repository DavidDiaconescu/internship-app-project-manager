'use server';

import { runWithIds, type ActionResult } from '@/lib/common/action-result';
import { addMember, removeMember } from '@/lib/members/members.service';

export async function addMemberAction(projectId: number, userId: number): Promise<ActionResult> {
    return runWithIds([projectId, userId], () => addMember(projectId, userId));
}

export async function removeMemberAction(projectId: number, userId: number): Promise<ActionResult> {
    return runWithIds([projectId, userId], () => removeMember(projectId, userId));
}
