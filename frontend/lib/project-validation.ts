// NEW: the project form rules as plain functions (no React), so they are easy to read and to unit-test.
// NAME_MAX and DESCRIPTION_MAX repeat the backend DTO rules (MaxLength 100 / 500): keep both sides in sync by hand
export const NAME_MAX = 100;
export const DESCRIPTION_MAX = 500;

// returns the error message to show under the name field, or null when the name is valid
export function validateProjectName(name: string): string | null {
    const trimmed = name.trim();
    if (!trimmed) return 'Name is required.';
    if (trimmed.length > NAME_MAX) return `Name must be at most ${NAME_MAX} characters.`;
    return null;
}
