import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AUTH_COOKIE_NAME } from '@/lib/auth/auth.constants';
import { LOGIN_PATH } from '@/lib/common/routes';

function getSecondsUntilExpiry(token: string): number {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString()) as { exp: number };
    return Math.max(payload.exp - Math.floor(Date.now() / 1000), 0);
}

export async function getAuthToken(): Promise<string | undefined> {
    return (await cookies()).get(AUTH_COOKIE_NAME)?.value;
}

export async function setAuthCookie(token: string): Promise<void> {
    (await cookies()).set(AUTH_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: getSecondsUntilExpiry(token),
    });
}

export async function deleteAuthCookie(): Promise<void> {
    (await cookies()).delete(AUTH_COOKIE_NAME);
}

export async function endSession(): Promise<never> {
    await deleteAuthCookie();
    redirect(LOGIN_PATH);
}
