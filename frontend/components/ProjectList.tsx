import { FolderKanban } from 'lucide-react';
import { ProjectCard } from '@/components/ProjectCard';
import type { Project } from '@/types/projects';

type ProjectListProps = {
    projects: Project[];
    onEdit?: (project: Project) => void;
    onDelete?: (project: Project) => void;
    onCreate?: () => void;
};

export function ProjectList({ projects, onEdit, onDelete, onCreate }: ProjectListProps) {
    if (projects.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-900">
                    <FolderKanban size={22} aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-zinc-900">Start your first project</h2>
                <p className="mt-1 text-sm text-zinc-600">Projects keep your work organized in one place.</p>
                {onCreate && (
                    <button
                        type="button"
                        onClick={onCreate}
                        className="mt-5 inline-flex h-10 items-center rounded-lg bg-teal-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900"
                    >
                        New project
                    </button>
                )}
            </div>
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