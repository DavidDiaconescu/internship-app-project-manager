'use client';

import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';
import { LABEL_IDS_PARAM } from '@/lib/projects/projects-query';

const EXPANDED_PARAM = 'expanded';

export function useExpandedProject() {
    const { replaceSearchParams, isPending } = useReplaceSearchParams();

    function toggleExpanded(projectId: number) {
        replaceSearchParams((params) => {
            const id = String(projectId);
            params.delete(LABEL_IDS_PARAM);

            if (params.get(EXPANDED_PARAM) === id) {
                params.delete(EXPANDED_PARAM);
            } else {
                params.set(EXPANDED_PARAM, id);
            }

            return params;
        });
    }

    return { toggleExpanded, isPending };
}
