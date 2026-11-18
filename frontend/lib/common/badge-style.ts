export type BadgeStyle = { label: string; badge: string; dot: string };
export type BadgeColors = Omit<BadgeStyle, 'label'>;

const UNKNOWN_BADGE_COLORS: BadgeColors = { badge: 'bg-amber-50 text-amber-800', dot: 'bg-amber-500' };

export function getBadgeStyle<T extends string>(
    value: string,
    colors: Record<T, BadgeColors>,
    labels: Record<T, string>,
): BadgeStyle {
    if (!Object.hasOwn(colors, value)) return { label: value, ...UNKNOWN_BADGE_COLORS };
    return { label: labels[value as T], ...colors[value as T] };
}
