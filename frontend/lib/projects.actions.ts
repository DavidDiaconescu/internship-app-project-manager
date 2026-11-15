"use server";

import { revalidatePath } from "next/cache";
import {
    ApiError,
    createProject,
    deleteProject,
    updateProject,
} from "@/lib/projects.service";
import type { ProjectFormValues, ProjectInput } from "@/types/projects";

export type ActionResult = {
    error?: string;
};

function toInput(values: ProjectFormValues): ProjectInput {
    return {
        projectName: values.projectName,
        projectDescription: values.projectDescription ?? null,
        projectStatus: values.projectStatus,
    };
}

async function run(op: () => Promise<unknown>): Promise<ActionResult> {
    try {
        await op();
    } catch (e) {
        if (e instanceof ApiError && (e.status === 400 || e.status === 404)) {
            return { error: e.message };
        }
        throw e;
    }
    revalidatePath('/');
    return {};
}

export async function createProjectAction(v: ProjectFormValues): Promise<ActionResult> {
    return run(() => createProject(toInput(v)));
}

export async function updateProjectAction(id: number, v: ProjectFormValues): Promise<ActionResult> {
    return run(() => updateProject(id, toInput(v)));
}

export async function deleteProjectAction(id: number): Promise<ActionResult> {
    return run(() => deleteProject(id));
}
