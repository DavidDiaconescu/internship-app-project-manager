import { getJson } from '@/lib/common/api';
import type { AnalyticsPeriod, ProjectAnalytics, UserAnalytics } from '@/types/analytics';

import { FROM_PARAM, PROJECT_PARAM, TO_PARAM } from '@/lib/analytics/analytics-query';

function toPeriodParams({ from, to }: AnalyticsPeriod): URLSearchParams {
    const params = new URLSearchParams();
    if (from) params.set(FROM_PARAM, from);
    if (to) params.set(TO_PARAM, to);
    return params;
}

export function getMyAnalytics(period: AnalyticsPeriod, projectId?: number): Promise<UserAnalytics> {
    const params = toPeriodParams(period);
    if (projectId !== undefined) params.set(PROJECT_PARAM, String(projectId));

    return getJson(`/analytics/me?${params}`);
}

export function getProjectAnalytics(projectId: number, period: AnalyticsPeriod): Promise<ProjectAnalytics> {
    return getJson(`/projects/${projectId}/analytics?${toPeriodParams(period)}`);
}
