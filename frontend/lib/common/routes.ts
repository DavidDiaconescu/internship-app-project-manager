export const HOME_PATH = '/';
export const ANALYTICS_PATH = '/analytics';

export function getProjectAnalyticsPath(projectId: number): string {
    return `/projects/${projectId}/analytics`;
}
export const LOGIN_PATH = '/login';
export const REGISTER_PATH = '/register';
export const LOGOUT_PATH = '/auth/logout';

export const PUBLIC_PATHS: string[] = [LOGIN_PATH, REGISTER_PATH];
