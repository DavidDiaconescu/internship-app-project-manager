import type { PaginatedProjects, Project, ProjectInput, ProjectsQuery } from '@/types/projects';
import { toSearchParams } from '@/lib/projects-query';

const API_URL = process.env.API_URL ?? "http://localhost:3001";


export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

async function request(path: string, init?: RequestInit): Promise<Response> {
    const response = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {

        const body = await response.json().catch(() => null);
        const message = Array.isArray(body?.message)
            ? body.message.join(", ")
            : (body?.message ?? response.statusText);
        throw new ApiError(response.status, message);
    }

    return response;
}

export async function listProjects(query: ProjectsQuery = {}): Promise<PaginatedProjects> {
    const queryString = toSearchParams(query).toString();
    const response = await request(queryString ? `/projects?${queryString}` : '/projects');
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

export async function deleteProject(id: number): Promise<void> {
    await request(`/projects/${id}`, { method: "DELETE" });
}
