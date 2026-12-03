import type { CSSProperties } from 'react';
import { LABEL_COLORS, type LabelColor } from '@/types/labels';

const UNKNOWN_LABEL_COLOR = '#71717A';

export function isLabelColor(value: string): value is LabelColor {
    return (LABEL_COLORS as readonly string[]).includes(value);
}

export function getLabelColor(value: string): string {
    return isLabelColor(value) ? value : UNKNOWN_LABEL_COLOR;
}

export function getLabelColorStyle(value: string, isSelected = false): CSSProperties {
    const color = getLabelColor(value);
    return {
        backgroundColor: `${color}${isSelected ? '33' : '1A'}`,
        borderColor: isSelected ? color : `${color}66`,
    };
}
