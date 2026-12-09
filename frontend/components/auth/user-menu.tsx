'use client';

import { useTransition } from 'react';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/common/button';
import { UserIdentity } from '@/components/common/user-identity';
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
            <UserIdentity user={user} variant="inverse" />
            <Button variant="inverse" onClick={handleLogout} disabled={isPending} aria-label="Log out">
                <LogOut size={16} aria-hidden="true" />
                <span className="hidden sm:inline">{isPending ? 'Logging out…' : 'Log out'}</span>
            </Button>
        </div>
    );
}
