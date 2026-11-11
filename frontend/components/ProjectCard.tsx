'use client';
import type { Project, ProjectStatus } from '@/types/projects';
import { CalendarDays, ChevronDown, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';

type ProjectCardProps = {
    project: Project;
    onEdit?: (project: Project) => void;
    onDelete?: (project: Project) => void;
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

export function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const status = statusStyles[project.projectStatus] ?? statusStyles.archived;

    return (
        // click anywhere on the card toggles the details
        <article
            onClick={() => setIsExpanded((current) => !current)}
            className="flex cursor-pointer flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 sm:flex-row sm:items-start sm:justify-between sm:p-5"
        >
            <div className="min-w-0 flex-1">
                {/*the title is a button too, so the card also works with the keyboard */}
                <button
                    type="button"
                    onClick={(event) => {
                        event.stopPropagation();
                        setIsExpanded((current) => !current);
                    }}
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
                                {new Date(project.createdAt).toLocaleString('en-GB', {
                                    dateStyle: 'medium',
                                    timeStyle: 'short',
                                })}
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
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${status.badge}`}>
                    <span className={`size-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
                    {status.label}
                </span>

                {onEdit && (
                    <button
                        type="button"
                        // stop the click so the card doesn't toggle
                        onClick={(event) => {
                            event.stopPropagation();
                            onEdit(project);
                        }}
                        aria-label={`Edit ${project.projectName}`}
                        className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-teal-900"
                    >
                        <Pencil size={16} aria-hidden="true" />
                    </button>
                )}

                {onDelete && (
                    <button
                        type="button"
                        // stop the click so the card doesn't toggle
                        onClick={(event) => {
                            event.stopPropagation();
                            onDelete(project);
                        }}
                        aria-label={`Delete ${project.projectName}`}
                        className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-700"
                    >
                        <Trash2 size={16} aria-hidden="true" />
                    </button>
                )}
            </div>
        </article>
    );
}