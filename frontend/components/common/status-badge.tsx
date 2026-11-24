import type { BadgeStyle } from '@/lib/common/badge-style';

type StatusBadgeProps = {
    style: BadgeStyle;
};

export function StatusBadge({ style }: StatusBadgeProps) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${style.badge}`}
        >
            <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
            {style.label}
        </span>
    );
}
