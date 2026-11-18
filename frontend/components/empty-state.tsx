import type { ReactNode } from 'react';
import { FolderKanban } from 'lucide-react';

type EmptyStateProps = {
    title: string;
    message: string;
    action?: ReactNode;
    icon?: ReactNode;
};

export function EmptyState({ title, message, action, icon }: EmptyStateProps) {
    return (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-900">
                {icon ?? <FolderKanban size={22} aria-hidden="true" />}
            </div>
            <h2 className="text-base font-semibold text-zinc-900">{title}</h2>
            <p className="mt-1 text-sm text-zinc-600">{message}</p>
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
