// NEW: the status pill (coloured dot + label), extracted from ProjectCard so it can be reused (e.g. in a status filter)
import { getStatusStyle } from '@/lib/project-status';

type StatusBadgeProps = {
    status: string;
};

export function StatusBadge({ status }: StatusBadgeProps) {
    const style = getStatusStyle(status);

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style.badge}`}>
            <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
            {style.label}
        </span>
    );
}
