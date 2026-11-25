import type { PaginatedProjects, Project, ProjectInput, ProjectsQuery } from '@/types/projects';
import { request } from '@/lib/common/api';
import { toSearchParams } from '@/lib/projects/projects-query';

export async function listProjects(query: ProjectsQuery = {}): Promise<PaginatedProjects> {
    const queryString = toSearchParams(query).toString();
    const response = await request(queryString ? `/projects?${queryString}` : '/projects');
    return response.json();
}

export async function createProject(input: ProjectInput): Promise<Project> {
    const response = await request('/projects', {
        method: 'POST',
        body: JSON.stringify(input),
    });
    return response.json();
}

export async function updateProject(id: number, input: ProjectInput): Promise<Project> {
    const response = await request(`/projects/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(input),
    });
    return response.json();
}

export async function deleteProject(id: number): Promise<void> {
    await request(`/projects/${id}`, { method: 'DELETE' });
}
