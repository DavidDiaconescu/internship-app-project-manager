'use client';

import type { ReactNode } from 'react';
import { CurrentUserProvider } from '@/components/auth/current-user-provider';
import { AppHeader } from '@/components/general/app-header';
import { ActiveSessionBar } from '@/components/work-sessions/active-session-bar';
import { ActiveSessionProvider } from '@/components/work-sessions/active-session-provider';
import type { User } from '@/types/auth';
import type { ActiveSession } from '@/types/work-sessions';

type AppShellProps = {
    user: User;
    activeSession: ActiveSession | null;
    headerActions?: ReactNode;
    children: ReactNode;
};

export function AppShell({ user, activeSession, headerActions, children }: AppShellProps) {
    return (
        <CurrentUserProvider user={user}>
            <ActiveSessionProvider activeSession={activeSession}>
                <AppHeader user={user} actions={headerActions} />
                <ActiveSessionBar />
                {children}
            </ActiveSessionProvider>
        </CurrentUserProvider>
    );
}
