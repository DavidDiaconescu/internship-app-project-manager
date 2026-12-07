import { firstParam, toPositiveInteger, type RawSearchParams } from '@/lib/common/search-params';
import type { AnalyticsPeriod } from '@/types/analytics';

export const FROM_PARAM = 'from';
export const TO_PARAM = 'to';
export const PROJECT_PARAM = 'projectId';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

type MyAnalyticsQuery = {
    period: AnalyticsPeriod;
    projectId?: number;
};

function toIsoDate(value: string | undefined): string | undefined {
    if (!value || !DATE_PATTERN.test(value)) return undefined;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value) ? value : undefined;
}

export function parsePeriod(raw: RawSearchParams): AnalyticsPeriod {
    const from = toIsoDate(firstParam(raw[FROM_PARAM]));
    const to = toIsoDate(firstParam(raw[TO_PARAM]));
    if (from && to && from > to) return { from };
    return { from, to };
}

export function parseMyAnalyticsQuery(raw: RawSearchParams): MyAnalyticsQuery {
    return {
        period: parsePeriod(raw),
        projectId: toPositiveInteger(firstParam(raw[PROJECT_PARAM])),
    };
}
