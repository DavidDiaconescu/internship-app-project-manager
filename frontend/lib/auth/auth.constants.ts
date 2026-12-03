export const AUTH_COOKIE_NAME = 'accessToken';

export const AUTH_API_PATHS = {
    register: '/auth/register',
    login: '/auth/login',
    me: '/auth/me',
} as const;

export const CREDENTIAL_API_PATHS: string[] = [AUTH_API_PATHS.register, AUTH_API_PATHS.login];
