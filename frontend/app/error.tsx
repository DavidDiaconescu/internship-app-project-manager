'use client';

import { useEffect } from 'react';

// CHANGED
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => {
        console.error('Render error', error.digest ?? error);
    }, [error]);

    return (
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                <span>Something went wrong. Please try again.</span>
                <button type="button" onClick={reset} className="font-medium underline">
                    Retry
                </button>
            </div>
        </main>
    );
}
