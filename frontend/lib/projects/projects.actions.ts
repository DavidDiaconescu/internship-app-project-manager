'use server';

import { run, runWithIds, type ActionResult } from '@/lib/common/action-result';
import { createProject, deleteProject, updateProject } from '@/lib/projects/projects.service';
import type { ProjectFormValues, ProjectInput } from '@/types/projects';

function toInput(values: ProjectFormValues): ProjectInput {
    return {
        projectName: values.projectName,
        projectDescription: values.projectDescription ?? null,
        projectStatus: values.projectStatus,
    };
}

export async function createProjectAction(v: ProjectFormValues): Promise<ActionResult> {
    return run(() => createProject(toInput(v)));
}

export async function updateProjectAction(id: number, v: ProjectFormValues): Promise<ActionResult> {
    return runWithIds([id], () => updateProject(id, toInput(v)));
}

export async function deleteProjectAction(id: number): Promise<ActionResult> {
    return runWithIds([id], () => deleteProject(id));
}
