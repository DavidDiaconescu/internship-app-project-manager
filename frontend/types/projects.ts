export type ProjectStatus = 'active' | 'completed' | 'archived';

export type Projects = {
    projectId: number;
    projectName: string;
    projectDescription?: string | null;
    projectStatus: ProjectStatus;
    createdAt: string;
};

export type ProjectFormValues = {
    projectName: string;
    projectDescription?: string;
    projectStatus: ProjectStatus;
};