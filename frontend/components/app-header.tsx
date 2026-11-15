import { FolderKanban, Plus } from 'lucide-react';
import { Button } from '@/components/button';

type AppHeaderProps = {
    onNewProject: () => void;
};

export function AppHeader({ onNewProject }: AppHeaderProps) {
    return (
        <header className="sticky top-0 z-10 border-b border-teal-950 bg-teal-900">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-white text-teal-900">
                        <FolderKanban size={18} strokeWidth={2.25} aria-hidden="true" />
                    </div>
                    <span className="font-display text-xl font-bold tracking-tight text-white">
                        Project Manager
                    </span>
                </div>

                <Button variant="inverse" onClick={onNewProject}>
                    <Plus size={16} aria-hidden="true" />
                    <span className="hidden sm:inline">New project</span>
                    <span className="sm:hidden">New</span>
                </Button>
            </div>
        </header>
    );
}