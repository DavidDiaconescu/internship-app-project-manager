import type { ReactNode } from 'react';
import { UserMenu } from '@/components/auth/user-menu';
import { AppBrand } from '@/components/general/app-brand';
import { HeaderNav } from '@/components/general/header-nav';
import type { User } from '@/types/auth';

type AppHeaderProps = {
    user: User;
    actions?: ReactNode;
};

export function AppHeader({ user, actions }: AppHeaderProps) {
    return (
        <header className="sticky top-0 z-10 border-b border-teal-950 bg-teal-900">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                    <AppBrand variant="onDark" isTextHiddenOnMobile />
                    <HeaderNav />
                </div>

                <div className="flex shrink-0 items-center gap-3">
                    {actions}
                    <UserMenu user={user} />
                </div>
            </div>
        </header>
    );
}
