'use client';

import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';

export function useAnalyticsFilters() {
    const { replaceSearchParams, isPending } = useReplaceSearchParams();

    function setFilter(name: string, value: string) {
        replaceSearchParams((params) => {
            if (value) {
                params.set(name, value);
            } else {
                params.delete(name);
            }
            return params;
        });
    }

    return { setFilter, isUpdating: isPending };
}
