'use server';

import { redirect } from 'next/navigation';
import { run, type ActionResult } from '@/lib/common/action-result';
import { login, register } from '@/lib/auth/auth.service';
import { endSession, setAuthCookie } from '@/lib/auth/auth-cookie';
import { HOME_PATH } from '@/lib/common/routes';
import type { LoginInput, RegisterInput } from '@/types/auth';

async function startSession(input: LoginInput): Promise<void> {
    const { accessToken } = await login(input);
    await setAuthCookie(accessToken);
}

export async function loginAction(input: LoginInput): Promise<ActionResult> {
    const result = await run(() => startSession(input));
    if (result.error) return result;
    redirect(HOME_PATH);
}

export async function registerAction(input: RegisterInput): Promise<ActionResult> {
    const result = await run(async () => {
        await register(input);
        await startSession({ userEmail: input.userEmail, password: input.password });
    });
    if (result.error) return result;
    redirect(HOME_PATH);
}

export async function logoutAction(): Promise<void> {
    await endSession();
}
