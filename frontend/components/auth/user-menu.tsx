'use client';

import { useTransition } from 'react';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/common/button';
import { logoutAction } from '@/lib/auth/auth.actions';
import type { User } from '@/types/auth';

type UserMenuProps = {
    user: User;
};

export function UserMenu({ user }: UserMenuProps) {
    const [isPending, startTransition] = useTransition();

    function handleLogout() {
        startTransition(async () => {
            await logoutAction();
        });
    }

    return (
        <div className="flex items-center gap-3">
            <div className="min-w-0 text-right">
                <p className="max-w-32 truncate text-sm font-semibold text-white sm:max-w-48">{user.userName}</p>
                <p className="hidden max-w-48 truncate text-xs text-teal-100 sm:block">{user.userEmail}</p>
            </div>
            <Button variant="inverse" onClick={handleLogout} disabled={isPending} aria-label="Log out">
                <LogOut size={16} aria-hidden="true" />
                <span className="hidden sm:inline">{isPending ? 'Logging out…' : 'Log out'}</span>
            </Button>
        </div>
    );
}
