'use client';

import { useOptimistic } from 'react';
import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';
import { SELECTED_TASK_PARAM } from '@/lib/projects/projects-query';

export function useSelectedTask(appliedTaskId: number | undefined) {
    const { replaceSearchParams, isPending } = useReplaceSearchParams();
    const [selectedTaskId, setOptimisticTaskId] = useOptimistic(appliedTaskId);

    function selectTask(taskId: number | undefined) {
        replaceSearchParams(
            (params) => {
                if (taskId === undefined) {
                    params.delete(SELECTED_TASK_PARAM);
                } else {
                    params.set(SELECTED_TASK_PARAM, String(taskId));
                }
                return params;
            },
            { onStart: () => setOptimisticTaskId(taskId) },
        );
    }

    function toggleTask(taskId: number) {
        selectTask(selectedTaskId === taskId ? undefined : taskId);
    }

    function clearTask() {
        selectTask(undefined);
    }

    return { selectedTaskId, isPending, toggleTask, clearTask };
}
