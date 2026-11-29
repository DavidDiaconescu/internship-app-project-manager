import { deleteResource, getJson, sendJson } from '@/lib/common/api';
import { toSearchParams } from '@/lib/projects/projects-query';
import type { Paginated } from '@/types/common';
import type { Project, ProjectInput, ProjectsQuery } from '@/types/projects';

export function listProjects(query: ProjectsQuery = {}): Promise<Paginated<Project>> {
    const queryString = toSearchParams(query).toString();
    return getJson(queryString ? `/projects?${queryString}` : '/projects');
}

export function createProject(input: ProjectInput): Promise<Project> {
    return sendJson('/projects', 'POST', input);
}

export function updateProject(id: number, input: ProjectInput): Promise<Project> {
    return sendJson(`/projects/${id}`, 'PATCH', input);
}

export function deleteProject(id: number): Promise<void> {
    return deleteResource(`/projects/${id}`);
}
