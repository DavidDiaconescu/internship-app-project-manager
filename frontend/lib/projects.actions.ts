"use server";

// Server Actions: functions that run on the Next.js server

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

export async function createProjectAction(values: ProjectFormValues): Promise<ActionResult> {
    try {
        await createProject(toInput(values));
    } catch (error) {
        // 400 = validation error from NestJS: show it in the form.
        if (error instanceof ApiError && error.status === 400) {
            return { error: error.message };
        }
        // Anything else is unexpected: error.tsx will show it.
        throw error;
    }

    revalidatePath("/"); // reload the list on the same page
    return {};
}

export async function updateProjectAction(id: number, values: ProjectFormValues): Promise<ActionResult> {
    try {
        await updateProject(id, toInput(values));
    } catch (error) {
        if (error instanceof ApiError && error.status === 400) {
            return { error: error.message };
        }
        throw error;
    }

    revalidatePath("/");
    return {};
}

export async function deleteProjectAction(id: number): Promise<ActionResult> {
    try {
        await deleteProject(id);
    } catch (error) {
        if (error instanceof ApiError) {
            return { error: error.message };
        }
        throw error;
    }

    revalidatePath("/");
    return {};
}