import { CalendarDays, FolderKanban, Pencil, Trash2 } from 'lucide-react';
import type { Project, ProjectStatus } from '@/types/project';

type ProjectListProps = {
    projects: Project[];
    onEdit?: (project: Project) => void;
    onDelete?: (project: Project) => void;
    onCreate?: () => void;
};

const statusStyles: Record<ProjectStatus, { label: string; badge: string; dot: string }> = {
    active: { label: 'Active', badge: 'bg-emerald-50 text-emerald-800', dot: 'bg-emerald-600' },
    completed: { label: 'Completed', badge: 'bg-blue-50 text-blue-800', dot: 'bg-blue-600' },
    archived: { label: 'Archived', badge: 'bg-zinc-100 text-zinc-700', dot: 'bg-zinc-500' },
};

function formatDate(isoDate: string): string {
    return new Date(isoDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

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
            {projects.map((project) => {
                const status = statusStyles[project.projectStatus];

                return (
                    <li key={project.projectId}>
                        <article className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 sm:flex-row sm:items-start sm:justify-between sm:p-5">
                            <div className="min-w-0">
                                <h2 className="truncate text-base font-semibold text-zinc-900">
                                    {project.projectName}
                                </h2>
                                <p className="mt-1 line-clamp-2 text-sm text-zinc-600">
                                    {project.projectDescription || 'No description'}
                                </p>
                                <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
                                    <CalendarDays size={13} aria-hidden="true" />
                                    Created {formatDate(project.createdAt)}
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.badge}`}>
                                    <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
                                    {status.label}
                                </span>

                                {onEdit && (
                                    <button
                                        type="button"
                                        onClick={() => onEdit(project)}
                                        aria-label={`Edit ${project.projectName}`}
                                        className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-teal-900"
                                    >
                                        <Pencil size={16} aria-hidden="true" />
                                    </button>
                                )}

                                {onDelete && (
                                    <button
                                        type="button"
                                        onClick={() => onDelete(project)}
                                        aria-label={`Delete ${project.projectName}`}
                                        className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-700"
                                    >
                                        <Trash2 size={16} aria-hidden="true" />
                                    </button>
                                )}
                            </div>
                        </article>
                    </li>
                );
            })}
        </ul>
    );
}