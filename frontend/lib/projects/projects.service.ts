import { deleteResource, getJson, sendJson } from '@/lib/common/api';
import { toSearchParams } from '@/lib/projects/projects-query';
import type { Paginated } from '@/types/common';
import type { Project, ProjectInput, ProjectOption, ProjectsQuery } from '@/types/projects';

export function listProjects(query: ProjectsQuery = {}): Promise<Paginated<Project>> {
    const queryString = toSearchParams(query).toString();
    return getJson(queryString ? `/projects?${queryString}` : '/projects');
}

// keep in sync with MAX_LIMIT in the backend
const PROJECT_OPTIONS_LIMIT = 100;

export async function listProjectOptions(): Promise<ProjectOption[]> {
    const { items } = await getJson<Paginated<Project>>(
        `/projects?limit=${PROJECT_OPTIONS_LIMIT}&sortBy=projectName&sortOrder=asc`,
    );
    return items.map(({ projectId, projectName }) => ({ projectId, projectName }));
}

export function getProject(id: number): Promise<Project> {
    return getJson(`/projects/${id}`);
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
