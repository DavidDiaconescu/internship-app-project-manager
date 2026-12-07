'use client';

import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';

type PageParamOptions = {
    resetParams?: readonly string[];
    scroll?: boolean;
};

export function usePageParam(paramName: string, { resetParams = [], scroll = false }: PageParamOptions = {}) {
    const { replaceSearchParams, isPending } = useReplaceSearchParams();

    function setPage(page: number) {
        replaceSearchParams(
            (params) => {
                if (page <= 1) {
                    params.delete(paramName);
                } else {
                    params.set(paramName, String(page));
                }
                resetParams.forEach((name) => params.delete(name));
                return params;
            },
            { scroll },
        );
    }

    return { setPage, isPending };
}
