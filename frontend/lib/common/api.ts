import { redirect } from 'next/navigation';
import { getAuthToken } from '@/lib/auth/auth-cookie';
import { CREDENTIAL_API_PATHS } from '@/lib/auth/auth.constants';
import { LOGOUT_PATH } from '@/lib/common/routes';
import { HTTP_STATUS } from '@/lib/common/http-status';

const API_URL = process.env.API_URL ?? 'http://localhost:3001';

export const SERVER_ERROR_MESSAGE = 'The server is unavailable right now. Please try again later.';

export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

export async function fallbackOnStatus<T>(promise: Promise<T>, status: number, fallback: T): Promise<T> {
    try {
        return await promise;
    } catch (e) {
        if (e instanceof ApiError && e.status === status) return fallback;
        throw e;
    }
}

async function send(path: string, init: RequestInit): Promise<Response> {
    try {
        return await fetch(`${API_URL}${path}`, init);
    } catch {
        throw new ApiError(HTTP_STATUS.SERVICE_UNAVAILABLE, SERVER_ERROR_MESSAGE);
    }
}

export async function request(path: string, init?: RequestInit): Promise<Response> {
    const headers = new Headers(init?.headers);
    if (!headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
    }

    const token = await getAuthToken();
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await send(path, { ...init, headers });

    if (response.status === HTTP_STATUS.UNAUTHORIZED && !CREDENTIAL_API_PATHS.includes(path)) {
        redirect(LOGOUT_PATH);
    }

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        const message = Array.isArray(body?.message) ? body.message.join(', ') : (body?.message ?? response.statusText);
        throw new ApiError(response.status, message);
    }

    return response;
}

export async function getJson<T>(path: string): Promise<T> {
    const response = await request(path);
    return response.json();
}

export async function sendJson<T>(path: string, method: 'POST' | 'PATCH' | 'PUT', body: unknown): Promise<T> {
    const response = await request(path, { method, body: JSON.stringify(body) });
    return response.json();
}

export async function deleteResource(path: string): Promise<void> {
    await request(path, { method: 'DELETE' });
}
