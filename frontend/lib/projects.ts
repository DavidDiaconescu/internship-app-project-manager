import type { Projects } from '@/types/projects';

export const mockProjects: Project[] = [
    {
        projectId: 1,
        projectName: 'Website redesign',
        projectDescription: 'New landing page and blog for the company website.',
        projectStatus: 'active',
        createdAt: '2026-11-07T10:35:52.428Z',
    },
    {
        projectId: 2,
        projectName: 'Mobile app',
        projectDescription: 'iOS and Android release of the customer app.',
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
    {
        projectId: 4,
        projectName: 'Marketing campaign Q4',
        projectDescription: 'Social ads and monthly newsletter.',
        projectStatus: 'active',
        createdAt: '2026-10-28T08:00:00.000Z',
    },
];