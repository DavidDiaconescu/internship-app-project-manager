// keep in sync with the backend DTO
export const NAME_MAX = 100;
export const DESCRIPTION_MAX = 500;

export function validateProjectName(name: string): string | null {
    const trimmed = name.trim();
    if (!trimmed) return 'Name is required.';
    if (trimmed.length > NAME_MAX) return `Name must be at most ${NAME_MAX} characters.`;
    return null;
}
