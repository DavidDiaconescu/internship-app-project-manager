import { getJson, sendJson } from '@/lib/common/api';
import { AUTH_API_PATHS } from '@/lib/auth/auth.constants';
import type { LoginInput, LoginResponse, RegisterInput, User } from '@/types/auth';

export function register(input: RegisterInput): Promise<User> {
    return sendJson(AUTH_API_PATHS.register, 'POST', input);
}

export function login(input: LoginInput): Promise<LoginResponse> {
    return sendJson(AUTH_API_PATHS.login, 'POST', input);
}

export function getCurrentUser(): Promise<User> {
    return getJson(AUTH_API_PATHS.me);
}
