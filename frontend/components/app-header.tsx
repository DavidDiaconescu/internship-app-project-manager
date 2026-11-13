import { FolderKanban, Plus } from 'lucide-react'; //importam iconite react dintr o biblioteca de react

type AppHeaderProps = { //se descriu ce fel de date primeste componenta
    onNewProject?: () => void; //o functie primita de la pagina pe care header ul o apeleaza la click , ? o face optionala
};

export function AppHeader({ onNewProject }: AppHeaderProps) { //practic aici este antetul componentei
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

                <button
                    type="button"
                    onClick={onNewProject}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-teal-900 transition-colors hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                    <Plus size={16} aria-hidden="true" />
                    <span className="hidden sm:inline">New project</span>
                    <span className="sm:hidden">New</span>
                </button>
            </div>
        </header>
    );
}