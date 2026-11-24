const API_URL = process.env.API_URL ?? 'http://localhost:3001';

export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

export async function request(path: string, init?: RequestInit): Promise<Response> {
    const response = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
        const body = await response.json().catch(() => null);
        const message = Array.isArray(body?.message) ? body.message.join(', ') : (body?.message ?? response.statusText);
        throw new ApiError(response.status, message);
    }

    return response;
}
