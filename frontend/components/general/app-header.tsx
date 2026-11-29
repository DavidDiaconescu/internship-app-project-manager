import { Plus } from 'lucide-react';
import { Button } from '@/components/common/button';
import { UserMenu } from '@/components/auth/user-menu';
import { AppBrand } from '@/components/general/app-brand';
import type { User } from '@/types/auth';

type AppHeaderProps = {
    user: User;
    onNewProject: () => void;
};

export function AppHeader({ user, onNewProject }: AppHeaderProps) {
    return (
        <header className="sticky top-0 z-10 border-b border-teal-950 bg-teal-900">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
                <AppBrand variant="onDark" />

                <div className="flex shrink-0 items-center gap-3">
                    <Button variant="inverse" onClick={onNewProject}>
                        <Plus size={16} aria-hidden="true" />
                        <span className="hidden sm:inline">New project</span>
                        <span className="sm:hidden">New</span>
                    </Button>
                    <UserMenu user={user} />
                </div>
            </div>
        </header>
    );
}
