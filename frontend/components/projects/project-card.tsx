'use client';
import Link from 'next/link';
import type { ExpandedProjectData, Project } from '@/types/projects';
import { CalendarDays, ChartColumn, ChevronDown, Pencil, Trash2 } from 'lucide-react';
import { getButtonClasses } from '@/components/common/button';
import { DetailItem } from '@/components/common/detail-item';
import { IconButton } from '@/components/common/icon-button';
import { ProjectMembers } from '@/components/members/project-members';
import { ProjectTasks } from '@/components/tasks/project-tasks';
import { ProjectComments } from '@/components/comments/project-comments';
import { StatusBadge } from '@/components/common/status-badge';
import { formatDate } from '@/lib/common/format-date';
import { getStatusStyle } from '@/lib/projects/project-status';
import { getProjectPermissions } from '@/lib/projects/project-permissions';
import { getRoleStyle } from '@/lib/members/member-role';
import { getProjectAnalyticsPath } from '@/lib/common/routes';

type ProjectCardProps = {
    project: Project;
    isExpanded: boolean;
    expanded: ExpandedProjectData | null;
    onToggleExpanded: (projectId: number) => void;
    onEdit: (project: Project) => void;
    onDelete: (project: Project) => void;
};

export function ProjectCard({ project, isExpanded, expanded, onToggleExpanded, onEdit, onDelete }: ProjectCardProps) {
    const status = getStatusStyle(project.projectStatus);
    const permissions = getProjectPermissions(project);

    return (
        <article className="rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                    <button
                        type="button"
                        onClick={() => onToggleExpanded(project.projectId)}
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
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <StatusBadge style={getRoleStyle(project.currentUserRole)} />
                    <StatusBadge style={status} />

                    {permissions.isProjectManageAllowed && (
                        <>
                            <IconButton
                                icon={Pencil}
                                label={`Edit ${project.projectName}`}
                                onClick={() => onEdit(project)}
                            />

                            <IconButton
                                icon={Trash2}
                                label={`Delete ${project.projectName}`}
                                onClick={() => onDelete(project)}
                                variant="danger"
                            />
                        </>
                    )}
                </div>
            </div>

            {isExpanded && expanded && (
                <>
                    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-zinc-100 pt-4 text-sm sm:grid-cols-3">
                        <DetailItem label="Status">{status.label}</DetailItem>
                        <DetailItem label="Created">{formatDate(project.createdAt, { withTime: true })}</DetailItem>
                        <DetailItem label="Project ID">#{project.projectId}</DetailItem>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <ProjectMembers
                            projectId={project.projectId}
                            members={expanded.members}
                            candidates={expanded.candidates}
                            isManageAllowed={permissions.isProjectManageAllowed}
                        />
                        <Link
                            href={getProjectAnalyticsPath(project.projectId)}
                            className={getButtonClasses('secondary')}
                        >
                            <ChartColumn size={16} aria-hidden="true" />
                            Analytics
                        </Link>
                    </div>
                    <ProjectTasks
                        projectId={project.projectId}
                        tasks={expanded.tasks}
                        taskPageInfo={expanded.taskPageInfo}
                        labels={expanded.labels}
                        selectedLabelIds={expanded.selectedLabelIds}
                        timeLog={expanded.timeLog}
                        permissions={permissions}
                        projectStatusLabel={status.label}
                    />
                    <ProjectComments
                        projectId={project.projectId}
                        comments={expanded.comments}
                        permissions={permissions}
                        projectStatusLabel={status.label}
                    />
                </>
            )}
        </article>
    );
}
