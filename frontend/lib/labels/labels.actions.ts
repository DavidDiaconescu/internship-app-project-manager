'use server';

import { runWithIds, type ActionResult } from '@/lib/common/action-result';
import { createLabel, deleteLabel, updateLabel } from '@/lib/labels/labels.service';
import type { Label, LabelFormValues } from '@/types/labels';

export type CreateLabelResult = ActionResult & {
    label?: Label;
};

export async function createLabelAction(projectId: number, values: LabelFormValues): Promise<CreateLabelResult> {
    let label: Label | undefined;
    const result = await runWithIds([projectId], async () => {
        label = await createLabel(projectId, values);
    });
    return { ...result, label };
}

export async function updateLabelAction(id: number, values: LabelFormValues): Promise<ActionResult> {
    return runWithIds([id], () => updateLabel(id, values));
}

export async function deleteLabelAction(id: number): Promise<ActionResult> {
    return runWithIds([id], () => deleteLabel(id));
}
