'use client';
import type { Project } from '@/types/projects';
import { CalendarDays, ChevronDown, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { IconButton } from '@/components/icon-button';
import { ProjectTasks } from '@/components/project-tasks';
import { StatusBadge } from '@/components/status-badge';
import { formatDate } from '@/lib/format-date';
import { getStatusStyle } from '@/lib/project-status';

type ProjectCardProps = {
    project: Project;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
};

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const status = getStatusStyle(project.projectStatus);

    return (
        <article className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 sm:flex-row sm:items-start sm:justify-between sm:p-5">
            <div className="min-w-0 flex-1">
                <button
                    type="button"
                    onClick={() => setIsExpanded((current) => !current)}
                    aria-expanded={isExpanded}
                    className="flex max-w-full items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-teal-900"
                >
                    <h2 className={`text-base font-semibold text-zinc-900 ${isExpanded ? '' : 'truncate'}`}>
                        {project.projectName}
                    </h2>
                    <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={`shrink-0 text-zinc-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                </button>

                <p className={`mt-1 text-sm text-zinc-600 ${isExpanded ? 'whitespace-pre-line' : 'line-clamp-2'}`}>
                    {project.projectDescription || 'No description'}
                </p>

                <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
                    <CalendarDays size={13} aria-hidden="true" />
                    Created {formatDate(project.createdAt)}
                </p>

                {isExpanded && (
                    <>
                        <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-zinc-100 pt-4 text-sm sm:grid-cols-3">
                            <div>
                                <dt className="text-zinc-500">Status</dt>
                                <dd className="font-medium text-zinc-900">{status.label}</dd>
                            </div>
                            <div>
                                <dt className="text-zinc-500">Created</dt>
                                <dd className="font-medium text-zinc-900">
                                    {formatDate(project.createdAt, { withTime: true })}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-zinc-500">Project ID</dt>
                                <dd className="font-medium text-zinc-900">#{project.projectId}</dd>
                            </div>
                        </dl>
                        <ProjectTasks projectId={project.projectId} tasks={[]} />
                    </>
                )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
                <StatusBadge style={status} />

                <IconButton icon={Pencil} label={`Edit ${project.projectName}`} onClick={() => onEdit(project)} />

                <IconButton
                    icon={Trash2}
                    label={`Delete ${project.projectName}`}
                    onClick={() => onDelete(project)}
                    variant="danger"
                />
            </div>
        </article>
    );
}
