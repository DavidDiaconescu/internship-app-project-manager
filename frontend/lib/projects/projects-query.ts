import { firstParam, isOneOf, toPositiveInteger, type RawSearchParams } from '@/lib/common/search-params';
import { MAX_LABEL_IDS } from '@/lib/common/validation';
import { PROJECT_STATUSES, SORT_FIELDS, SORT_ORDERS, type ProjectsQuery } from '@/types/projects';

export const PAGE_PARAM = 'page';
export const TASKS_PAGE_PARAM = 'tasksPage';
export const LABEL_IDS_PARAM = 'labelIds';
export const EXPANDED_PARAM = 'expanded';
export const MEMBERS_PARAM = 'members';
export const MEMBERS_OPEN = 'open';
export const TIME_LOG_PARAM = 'timeLog';

export function parseProjectsQuery(raw: RawSearchParams): ProjectsQuery {
    const search = firstParam(raw.search)?.trim();
    const status = firstParam(raw.status);
    const sortBy = firstParam(raw.sortBy);
    const sortOrder = firstParam(raw.sortOrder);

    return {
        search: search || undefined,
        status: isOneOf(PROJECT_STATUSES, status) ? status : undefined,
        sortBy: isOneOf(SORT_FIELDS, sortBy) ? sortBy : undefined,
        sortOrder: isOneOf(SORT_ORDERS, sortOrder) ? sortOrder : undefined,
        page: toPositiveInteger(firstParam(raw[PAGE_PARAM])),
    };
}

export function parseExpandedProjectId(raw: RawSearchParams): number | undefined {
    return toPositiveInteger(firstParam(raw[EXPANDED_PARAM]));
}

export function parseTasksPage(raw: RawSearchParams): number | undefined {
    return toPositiveInteger(firstParam(raw[TASKS_PAGE_PARAM]));
}

export function parseTimeLogTaskId(raw: RawSearchParams): number | undefined {
    return toPositiveInteger(firstParam(raw[TIME_LOG_PARAM]));
}

export function parseIsMembersOpen(raw: RawSearchParams): boolean {
    return firstParam(raw[MEMBERS_PARAM]) === MEMBERS_OPEN;
}

export function parseLabelIds(raw: RawSearchParams): number[] {
    const value = firstParam(raw[LABEL_IDS_PARAM]);
    if (!value) return [];

    const ids = value
        .split(',')
        .map(toPositiveInteger)
        .filter((id) => id !== undefined);

    return [...new Set(ids)].slice(0, MAX_LABEL_IDS);
}

export function toSearchParams(query: ProjectsQuery): URLSearchParams {
    const params = new URLSearchParams();
    if (query.search) params.set('search', query.search);
    if (query.status) params.set('status', query.status);
    if (query.sortBy) params.set('sortBy', query.sortBy);
    if (query.sortOrder) params.set('sortOrder', query.sortOrder);
    if (query.page) params.set(PAGE_PARAM, String(query.page));
    return params;
}
