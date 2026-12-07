'use client';

import { use } from 'react';
import { CurrentUserContext } from '@/components/auth/current-user-provider';
import type { User } from '@/types/auth';

export function useCurrentUser(): User {
    const user = use(CurrentUserContext);
    if (!user) throw new Error('useCurrentUser must be used inside CurrentUserProvider');
    return user;
}
