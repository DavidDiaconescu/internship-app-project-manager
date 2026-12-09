// keep in sync with the backend DTOs
export const NAME_MAX = 100;
export const DESCRIPTION_MAX = 500;
export const LABEL_NAME_MAX = 50;
export const MAX_LABEL_IDS = 50;
export const EMAIL_MAX = 254;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;
export const COMMENT_CONTENT_MAX = 2000;
export const SESSION_NOTE_MAX = 500;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(name: string, max: number = NAME_MAX): string | null {
    const trimmed = name.trim();
    if (!trimmed) return 'Name is required.';
    if (trimmed.length > max) return `Name must be at most ${max} characters.`;
    return null;
}

export function validateEmail(email: string): string | null {
    const trimmed = email.trim();
    if (!trimmed) return 'Email is required.';
    if (trimmed.length > EMAIL_MAX) return `Email must be at most ${EMAIL_MAX} characters.`;
    if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.';
    return null;
}

export function validateRequiredPassword(password: string): string | null {
    return password ? null : 'Password is required.';
}

export function validateNewPassword(password: string): string | null {
    const requiredError = validateRequiredPassword(password);
    if (requiredError) return requiredError;
    if (password.length < PASSWORD_MIN) return `Password must be at least ${PASSWORD_MIN} characters.`;
    if (password.length > PASSWORD_MAX) return `Password must be at most ${PASSWORD_MAX} characters.`;
    return null;
}

export function validateCommentContent(content: string): string | null {
    const trimmed = content.trim();
    if (!trimmed) return 'Comment must not be empty.';
    if (trimmed.length > COMMENT_CONTENT_MAX) return `Comment must be at most ${COMMENT_CONTENT_MAX} characters.`;
    return null;
}
