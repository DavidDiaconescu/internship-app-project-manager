import { ProjectCard } from '@/components/projects/project-card';
import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/common/button';
import type { Project } from '@/types/projects';
import type { Task } from '@/types/tasks';

type ProjectListProps = {
    projects: Project[];
    expandedProjectId?: number;
    tasks: Task[];
    totalTasks: number;
    onToggleExpanded: (projectId: number) => void;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
    onCreate: () => void;
};

export function ProjectList({
    projects,
    expandedProjectId,
    tasks,
    totalTasks,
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
                            tasks={isExpanded ? tasks : []}
                            totalTasks={isExpanded ? totalTasks : 0}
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
