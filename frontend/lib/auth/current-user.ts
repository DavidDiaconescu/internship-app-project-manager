import { redirect } from 'next/navigation';
import { fallbackOnStatus } from '@/lib/common/api';
import { getCurrentUser } from '@/lib/auth/auth.service';
import { HTTP_STATUS } from '@/lib/common/http-status';
import { LOGOUT_PATH } from '@/lib/common/routes';
import type { User } from '@/types/auth';

export async function loadCurrentUser(): Promise<User> {
    const user = await fallbackOnStatus<User | null>(getCurrentUser(), HTTP_STATUS.NOT_FOUND, null);
    if (!user) redirect(LOGOUT_PATH);
    return user;
}
