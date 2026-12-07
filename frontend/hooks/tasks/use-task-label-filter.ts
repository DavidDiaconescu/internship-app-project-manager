'use client';

import { useOptimistic } from 'react';
import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';
import { LABEL_IDS_PARAM, TASKS_PAGE_PARAM } from '@/lib/projects/projects-query';

export function useTaskLabelFilter(appliedLabelIds: number[]) {
    const { replaceSearchParams, isPending } = useReplaceSearchParams();
    const [selectedLabelIds, setOptimisticLabelIds] = useOptimistic(appliedLabelIds);

    function setSelectedLabelIds(labelIds: number[]) {
        replaceSearchParams(
            (params) => {
                if (labelIds.length > 0) {
                    params.set(LABEL_IDS_PARAM, labelIds.join(','));
                } else {
                    params.delete(LABEL_IDS_PARAM);
                }
                params.delete(TASKS_PAGE_PARAM);
                return params;
            },
            { onStart: () => setOptimisticLabelIds(labelIds) },
        );
    }

    function clearFilter() {
        setSelectedLabelIds([]);
    }

    function removeFromFilter(labelId: number) {
        if (selectedLabelIds.includes(labelId)) {
            setSelectedLabelIds(selectedLabelIds.filter((id) => id !== labelId));
        }
    }

    return {
        selectedLabelIds,
        setSelectedLabelIds,
        isFiltering: selectedLabelIds.length > 0,
        isPending,
        clearFilter,
        removeFromFilter,
    };
}
