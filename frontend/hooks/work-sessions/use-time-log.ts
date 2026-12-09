'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';
import { toPositiveInteger } from '@/lib/common/search-params';
import { TIME_LOG_PARAM } from '@/lib/projects/projects-query';

export function useTimeLog() {
    const searchParams = useSearchParams();
    const { replaceSearchParams, isPending } = useReplaceSearchParams();
    const [openTaskId, setOpenTaskId] = useState(toPositiveInteger(searchParams.get(TIME_LOG_PARAM) ?? undefined));

    function toggle(taskId: number) {
        const nextTaskId = openTaskId === taskId ? undefined : taskId;
        setOpenTaskId(nextTaskId);
        replaceSearchParams((params) => {
            if (nextTaskId === undefined) {
                params.delete(TIME_LOG_PARAM);
            } else {
                params.set(TIME_LOG_PARAM, String(nextTaskId));
            }
            return params;
        });
    }

    return { openTaskId, isLoading: isPending, toggle };
}
