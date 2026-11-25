// keep in sync with the backend DTOs
export const NAME_MAX = 100;
export const DESCRIPTION_MAX = 500;
export const LABEL_NAME_MAX = 50;
export const MAX_LABEL_IDS = 50;

export function validateName(name: string, max: number = NAME_MAX): string | null {
    const trimmed = name.trim();
    if (!trimmed) return 'Name is required.';
    if (trimmed.length > max) return `Name must be at most ${max} characters.`;
    return null;
}
