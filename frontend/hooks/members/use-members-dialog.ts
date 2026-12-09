'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useReplaceSearchParams } from '@/hooks/common/use-replace-search-params';
import { MEMBERS_OPEN, MEMBERS_PARAM } from '@/lib/projects/projects-query';

export function useMembersDialog() {
    const searchParams = useSearchParams();
    const { replaceSearchParams, isPending } = useReplaceSearchParams();
    const [isOpen, setIsOpen] = useState(searchParams.get(MEMBERS_PARAM) === MEMBERS_OPEN);

    function open() {
        setIsOpen(true);
        replaceSearchParams((params) => {
            params.set(MEMBERS_PARAM, MEMBERS_OPEN);
            return params;
        });
    }

    function close() {
        setIsOpen(false);
        replaceSearchParams((params) => {
            params.delete(MEMBERS_PARAM);
            return params;
        });
    }

    return { isOpen, isLoading: isPending, open, close };
}
