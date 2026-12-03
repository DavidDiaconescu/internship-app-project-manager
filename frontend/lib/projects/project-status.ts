import { getBadgeStyle, type BadgeColors, type BadgeStyle } from '@/lib/common/badge-style';
import { DEFAULT_PROJECT_STATUS, STATUS_LABELS, type Project, type ProjectStatus } from '@/types/projects';

const STATUS_COLORS: Record<ProjectStatus, BadgeColors> = {
    active: { badge: 'bg-emerald-50 text-emerald-800', dot: 'bg-emerald-600' },
    completed: { badge: 'bg-blue-50 text-blue-800', dot: 'bg-blue-600' },
    archived: { badge: 'bg-zinc-100 text-zinc-700', dot: 'bg-zinc-500' },
};

export function getStatusStyle(status: string): BadgeStyle {
    return getBadgeStyle(status, STATUS_COLORS, STATUS_LABELS);
}

export const isProjectActive = (project: Project) => project.projectStatus === DEFAULT_PROJECT_STATUS;
