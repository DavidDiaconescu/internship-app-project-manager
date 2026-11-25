'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

const EXPANDED_PARAM = 'expanded';

export function useExpandedProject() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    function toggleExpanded(projectId: number) {
        const params = new URLSearchParams(searchParams.toString());
        const id = String(projectId);

        if (params.get(EXPANDED_PARAM) === id) {
            params.delete(EXPANDED_PARAM);
        } else {
            params.set(EXPANDED_PARAM, id);
        }

        const queryString = params.toString();

        startTransition(() => {
            router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
        });
    }

    return { toggleExpanded, isPending };
}
