'use client';

import { createContext, useState, type ReactNode } from 'react';
import { StopSessionDialog } from '@/components/work-sessions/stop-session-dialog';
import type { ActiveSession } from '@/types/work-sessions';

type ActiveSessionContextValue = {
    activeSession: ActiveSession | null;
    requestStop: () => void;
};

export const ActiveSessionContext = createContext<ActiveSessionContextValue | null>(null);

type ActiveSessionProviderProps = {
    activeSession: ActiveSession | null;
    children: ReactNode;
};

export function ActiveSessionProvider({ activeSession, children }: ActiveSessionProviderProps) {
    const [isStopOpen, setIsStopOpen] = useState(false);

    return (
        <ActiveSessionContext value={{ activeSession, requestStop: () => setIsStopOpen(true) }}>
            {children}
            {activeSession && (
                <StopSessionDialog session={activeSession} isOpen={isStopOpen} onClose={() => setIsStopOpen(false)} />
            )}
        </ActiveSessionContext>
    );
}
