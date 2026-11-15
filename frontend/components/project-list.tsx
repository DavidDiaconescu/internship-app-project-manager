import { ProjectCard } from '@/components/project-card';
import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/button';
import type { Project } from '@/types/projects';

type ProjectListProps = {
    projects: Project[];
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
    onCreate: () => void;
};

export function ProjectList({ projects, onEdit, onDelete, onCreate }: ProjectListProps) {
    if (projects.length === 0) {
        return (
            <EmptyState
                title="Start your first project"
                message="Projects keep your work organized in one place."
                action={<Button onClick={onCreate}>New project</Button>}
            />
        );
    }

    return (
        <ul className="flex flex-col gap-3" aria-label="Projects">
            {projects.map((project) => (
                <li key={project.projectId}>
                    <ProjectCard project={project} onEdit={onEdit} onDelete={onDelete} />
                </li>
            ))}
        </ul>
    );
}
