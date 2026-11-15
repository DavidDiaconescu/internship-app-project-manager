'use client';
import type { Project } from '@/types/projects';
import { CalendarDays, ChevronDown, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
// CHANGED: status styles, the date formatter and the badge moved to their own files
import { StatusBadge } from '@/components/status-badge';
import { formatDate } from '@/lib/format-date';
import { getStatusStyle } from '@/lib/project-status';

type ProjectCardProps = {
    project: Project;
    // CHANGED: required; the Edit and Delete buttons are always shown
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
};

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    // CHANGED: no more silent fallback to "Archived"; an unknown status shows its own name (see lib/project-status.ts)
    const status = getStatusStyle(project.projectStatus);

    return (
        // CHANGED: the card itself is no longer clickable; only the title button toggles the details,
        // so the Edit/Delete buttons don't need event.stopPropagation() anymore
        <article
            className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 sm:flex-row sm:items-start sm:justify-between sm:p-5"
        >
            <div className="min-w-0 flex-1">
                {/*the title is a button too, so the card also works with the keyboard */}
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

                {/* full description when expanded */}
                <p className={`mt-1 text-sm text-zinc-600 ${isExpanded ? 'whitespace-pre-line' : 'line-clamp-2'}`}>
                    {project.projectDescription || 'No description'}
                </p>

                <p className="mt-3 flex items-center gap-1.5 text-xs text-zinc-500">
                    <CalendarDays size={13} aria-hidden="true" />
                    Created {formatDate(project.createdAt)}
                </p>

                {/* extra details, only when expanded */}
                {isExpanded && (
                    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-zinc-100 pt-4 text-sm sm:grid-cols-3">
                        <div>
                            <dt className="text-zinc-500">Status</dt>
                            <dd className="font-medium text-zinc-900">{status.label}</dd>
                        </div>
                        <div>
                            <dt className="text-zinc-500">Created</dt>
                            <dd className="font-medium text-zinc-900">
                                {/* CHANGED: reuses formatDate (with the time) instead of its own toLocaleString */}
                                {formatDate(project.createdAt, { withTime: true })}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-zinc-500">Project ID</dt>
                            <dd className="font-medium text-zinc-900">#{project.projectId}</dd>
                        </div>
                    </dl>
                )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
                {/* CHANGED: the badge is now the reusable StatusBadge component */}
                <StatusBadge status={project.projectStatus} />

                <button
                    type="button"
                    onClick={() => onEdit(project)}
                    aria-label={`Edit ${project.projectName}`}
                    className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-teal-900"
                >
                    <Pencil size={16} aria-hidden="true" />
                </button>

                <button
                    type="button"
                    onClick={() => onDelete(project)}
                    aria-label={`Delete ${project.projectName}`}
                    className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-700"
                >
                    <Trash2 size={16} aria-hidden="true" />
                </button>
            </div>
        </article>
    );
}