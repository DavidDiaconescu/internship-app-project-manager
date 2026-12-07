'use client';

import { createContext, type ReactNode } from 'react';
import type { User } from '@/types/auth';

export const CurrentUserContext = createContext<User | null>(null);

type CurrentUserProviderProps = {
    user: User;
    children: ReactNode;
};

export function CurrentUserProvider({ user, children }: CurrentUserProviderProps) {
    return <CurrentUserContext value={user}>{children}</CurrentUserContext>;
}
