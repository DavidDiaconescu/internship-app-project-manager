'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

type ReusableModalProps = {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    children: ReactNode;
};

export function ReusableModal({ isOpen, onClose, title, description, children }: ReusableModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        }

        if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            onClose={onClose}
            aria-labelledby={title ? titleId : undefined}
            className="m-auto w-[min(100%-2rem,32rem)] rounded-xl border border-zinc-200 bg-white p-0 text-zinc-900 backdrop:bg-zinc-900/40"
        >
            {title && (
                <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-5 py-4">
                    <div>
                        <h2 id={titleId} className="text-lg font-semibold">
                            {title}
                        </h2>
                        {description && <p className="mt-1 text-sm text-zinc-600">{description}</p>}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-teal-900"
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>
            )}

            {children}
        </dialog>
    );
}
