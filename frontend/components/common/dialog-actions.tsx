import type { ReactNode } from 'react';

type DialogActionsProps = {
    children: ReactNode;
    hasDivider?: boolean;
};

export function DialogActions({ children, hasDivider = true }: DialogActionsProps) {
    return (
        <div className={`flex justify-end gap-2 ${hasDivider ? 'border-t border-zinc-100 pt-4' : ''}`}>{children}</div>
    );
}
