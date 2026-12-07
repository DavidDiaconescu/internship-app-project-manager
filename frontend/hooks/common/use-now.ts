'use client';

import { useSyncExternalStore } from 'react';

const TICK_MS = 15 * 1000;

function subscribe(onTick: () => void): () => void {
    const intervalId = setInterval(onTick, TICK_MS);
    return () => clearInterval(intervalId);
}

function getNow(): number {
    return Math.floor(Date.now() / TICK_MS) * TICK_MS;
}

// null on the server, so the first client render matches the HTML
function getServerNow(): null {
    return null;
}

export function useNow(): number | null {
    return useSyncExternalStore(subscribe, getNow, getServerNow);
}
