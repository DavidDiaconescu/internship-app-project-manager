// keep in sync with LabelColor in the backend
export const LABEL_COLORS = [
    '#EF4444',
    '#F97316',
    '#F59E0B',
    '#EAB308',
    '#84CC16',
    '#22C55E',
    '#10B981',
    '#14B8A6',
    '#06B6D4',
    '#0EA5E9',
    '#3B82F6',
    '#6366F1',
    '#8B5CF6',
    '#A855F7',
    '#EC4899',
] as const;
export type LabelColor = (typeof LABEL_COLORS)[number];

export const DEFAULT_LABEL_COLOR: LabelColor = '#3B82F6';

export const LABEL_COLOR_NAMES: Record<LabelColor, string> = {
    '#EF4444': 'Red',
    '#F97316': 'Orange',
    '#F59E0B': 'Amber',
    '#EAB308': 'Yellow',
    '#84CC16': 'Lime',
    '#22C55E': 'Green',
    '#10B981': 'Emerald',
    '#14B8A6': 'Teal',
    '#06B6D4': 'Cyan',
    '#0EA5E9': 'Sky',
    '#3B82F6': 'Blue',
    '#6366F1': 'Indigo',
    '#8B5CF6': 'Violet',
    '#A855F7': 'Purple',
    '#EC4899': 'Pink',
};

export type Label = {
    labelId: number;
    labelName: string;
    labelColor: LabelColor;
    projectId: number;
};

export type LabelFormValues = {
    labelName: string;
    labelColor: LabelColor;
};
