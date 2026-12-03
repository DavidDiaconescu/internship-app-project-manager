'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

type ReplaceOptions = {
    scroll?: boolean;
    onStart?: () => void;
};

export function useReplaceSearchParams() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    function replaceSearchParams(
        update: (params: URLSearchParams) => URLSearchParams,
        { scroll = false, onStart }: ReplaceOptions = {},
    ) {
        const queryString = update(new URLSearchParams(searchParams.toString())).toString();

        startTransition(() => {
            onStart?.();
            router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll });
        });
    }

    return { replaceSearchParams, isPending };
}
