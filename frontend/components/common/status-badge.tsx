import { Badge } from '@/components/common/badge';
import type { BadgeStyle } from '@/lib/common/badge-style';

type StatusBadgeProps = {
    style: BadgeStyle;
};

export function StatusBadge({ style }: StatusBadgeProps) {
    return (
        <Badge className={style.badge}>
            <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
            {style.label}
        </Badge>
    );
}
