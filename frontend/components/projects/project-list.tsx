import { ProjectCard } from '@/components/projects/project-card';
import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/common/button';
import type { ExpandedProjectData, Project } from '@/types/projects';

type ProjectListProps = {
    projects: Project[];
    expandedProjectId?: number;
    expanded: ExpandedProjectData;
    onToggleExpanded: (projectId: number) => void;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
    onCreate: () => void;
};

export function ProjectList({
    projects,
    expandedProjectId,
    expanded,
    onToggleExpanded,
    onEdit,
    onDelete,
    onCreate,
}: ProjectListProps) {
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
            {projects.map((project) => {
                const isExpanded = project.projectId === expandedProjectId;

                return (
                    <li key={project.projectId}>
                        <ProjectCard
                            project={project}
                            isExpanded={isExpanded}
                            expanded={isExpanded ? expanded : null}
                            onToggleExpanded={onToggleExpanded}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    </li>
                );
            })}
        </ul>
    );
}
