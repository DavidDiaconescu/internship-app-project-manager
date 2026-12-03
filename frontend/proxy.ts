import { NextResponse, type NextRequest } from 'next/server';
import { AUTH_COOKIE_NAME } from '@/lib/auth/auth.constants';
import { HOME_PATH, LOGIN_PATH, PUBLIC_PATHS } from '@/lib/common/routes';

const NAVIGATION_METHODS = ['GET', 'HEAD'];

export function proxy(request: NextRequest) {
    if (!NAVIGATION_METHODS.includes(request.method)) {
        return NextResponse.next();
    }

    const hasToken = request.cookies.has(AUTH_COOKIE_NAME);
    const isPublicPath = PUBLIC_PATHS.includes(request.nextUrl.pathname);

    if (!hasToken && !isPublicPath) {
        return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
    }

    if (hasToken && isPublicPath) {
        return NextResponse.redirect(new URL(HOME_PATH, request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.\\w+$).*)'],
};
