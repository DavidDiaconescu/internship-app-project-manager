import { STATUS_LABELS, type ProjectStatus } from '@/types/projects';

type StatusStyle = { label: string; badge: string; dot: string };
type StatusColors = Omit<StatusStyle, 'label'>;

const STATUS_COLORS: Record<ProjectStatus, StatusColors> = {
    active: { badge: 'bg-emerald-50 text-emerald-800', dot: 'bg-emerald-600' },
    completed: { badge: 'bg-blue-50 text-blue-800', dot: 'bg-blue-600' },
    archived: { badge: 'bg-zinc-100 text-zinc-700', dot: 'bg-zinc-500' },
};

// unknown status: show its raw name
const UNKNOWN_STATUS_STYLE = { badge: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500' };

export function getStatusStyle(status: string): StatusStyle {
    const colors = STATUS_COLORS[status as ProjectStatus];
    if (!colors) return { label: status, ...UNKNOWN_STATUS_STYLE };
    return { label: STATUS_LABELS[status as ProjectStatus], ...colors };
}
