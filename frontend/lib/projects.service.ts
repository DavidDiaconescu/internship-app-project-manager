// Every HTTP call to the NestJS backend lives in this file.
// These functions run on the Next.js server (Server Components and Server Actions),
// so the browser never talks to the backend directly.
import type { PaginatedProjects, Project, ProjectStatus } from '@/types/projects';

const API_URL = process.env.API_URL ?? "http://localhost:3001";


export type ProjectInput = {
    projectName: string;
    projectDescription: string | null;
    projectStatus: ProjectStatus;
};

//cautare si filtrare va veni aici

// Thrown when the backend answers with an error status (400, 404, 500...).
export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

// Sends the request and throws ApiError if the response is not 2xx.
async function request(path: string, init?: RequestInit): Promise<Response> {
    const response = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        // NestJS errors look like { statusCode, error, message }.
        // For validation errors, message is a list: ["title should not be empty", ...].
        const body = await response.json();
        const message = Array.isArray(body.message)
            ? body.message.join(", ")
            : body.message;
        throw new ApiError(response.status, message);
    }

    return response;
}

export async function listProjects(): Promise<PaginatedProjects> {
    const response = await request('/projects');
    return response.json();
}

export async function createProject(input: ProjectInput): Promise<Project> {
    const response = await request("/projects", {
        method: "POST",
        body: JSON.stringify(input),
    });
    return response.json();
}

export async function updateProject(id: number, input: ProjectInput): Promise<Project> {
    const response = await request(`/projects/${id}`, {
        method: "PATCH",
        body: JSON.stringify(input),
    });
    return response.json();
}

// DELETE answers 204 No Content: there is no body to read.
export async function deleteProject(id: number): Promise<void> {
    await request(`/projects/${id}`, { method: "DELETE" });
}
