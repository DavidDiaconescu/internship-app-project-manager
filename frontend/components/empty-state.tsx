// NEW: a reusable "nothing to show" block. It takes a title and a message, so "no projects yet" and
// "no results for this search" (when search/filters arrive) are the same component with different text
import type { ReactNode } from 'react';
import { FolderKanban } from 'lucide-react';

type EmptyStateProps = {
    title: string;
    message: string;
    action?: ReactNode; // optional button under the message, e.g. "New project"
};

export function EmptyState({ title, message, action }: EmptyStateProps) {
    return (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-900">
                <FolderKanban size={22} aria-hidden="true" />
            </div>
            <h2 className="text-base font-semibold text-zinc-900">{title}</h2>
            <p className="mt-1 text-sm text-zinc-600">{message}</p>
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
