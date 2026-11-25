'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { IconButton } from '@/components/common/icon-button';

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
                    <IconButton icon={X} label="Close" onClick={onClose} iconSize={18} />
                </div>
            )}

            {isOpen && children}
        </dialog>
    );
}
