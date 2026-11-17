import type { Project } from '@/types/project';

export const mockProjects: Project[] = [
    {
        projectId: 1,
        projectName: 'Website redesign',
        projectDescription: 'New landing page and blog',
        projectStatus: 'active',
        createdAt: '2026-11-07T10:35:52.428Z',
    },
    {
        projectId: 2,
        projectName: 'Mobile app',
        projectDescription: 'iOS and Android release',
        projectStatus: 'completed',
        createdAt: '2026-11-05T09:12:00.000Z',
    },
    {
        projectId: 3,
        projectName: 'Internal CRM',
        projectDescription: null,
        projectStatus: 'archived',
        createdAt: '2026-11-01T14:20:00.000Z',
    },
];