'use client';

import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';
import { EXPANDED_PARAM, LABEL_IDS_PARAM, MEMBERS_PARAM, SELECTED_TASK_PARAM } from '@/lib/projects/projects-query';

export function useExpandedProject() {
    const { replaceSearchParams, isPending } = useReplaceSearchParams();

    function toggleExpanded(projectId: number) {
        replaceSearchParams((params) => {
            const id = String(projectId);
            params.delete(LABEL_IDS_PARAM);
            params.delete(MEMBERS_PARAM);
            params.delete(SELECTED_TASK_PARAM);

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
