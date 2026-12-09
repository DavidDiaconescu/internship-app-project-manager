'use client';

import { use } from 'react';
import { ActiveSessionContext } from '@/components/work-sessions/active-session-provider';

export function useActiveSession() {
    const value = use(ActiveSessionContext);
    if (!value) throw new Error('useActiveSession must be used inside ActiveSessionProvider');
    return value;
}
