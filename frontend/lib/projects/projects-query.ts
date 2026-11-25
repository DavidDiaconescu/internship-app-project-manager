import { MAX_LABEL_IDS } from '@/lib/common/validation';
import { PROJECT_STATUSES, SORT_FIELDS, SORT_ORDERS, type ProjectsQuery } from '@/types/projects';

export const LABEL_IDS_PARAM = 'labelIds';

export type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string | undefined {
    return Array.isArray(value) ? value[0] : value;
}

function isOneOf<T extends string>(list: readonly T[], value: string | undefined): value is T {
    return value !== undefined && (list as readonly string[]).includes(value);
}

export function parseProjectsQuery(raw: RawSearchParams): ProjectsQuery {
    const search = first(raw.search)?.trim();
    const status = first(raw.status);
    const sortBy = first(raw.sortBy);
    const sortOrder = first(raw.sortOrder);
    const page = Number(first(raw.page));

    return {
        search: search || undefined,
        status: isOneOf(PROJECT_STATUSES, status) ? status : undefined,
        sortBy: isOneOf(SORT_FIELDS, sortBy) ? sortBy : undefined,
        sortOrder: isOneOf(SORT_ORDERS, sortOrder) ? sortOrder : undefined,
        page: Number.isInteger(page) && page >= 1 ? page : undefined,
    };
}

export function parseExpandedProjectId(raw: RawSearchParams): number | undefined {
    const expanded = Number(first(raw.expanded));
    return Number.isInteger(expanded) && expanded >= 1 ? expanded : undefined;
}

export function parseLabelIds(raw: RawSearchParams): number[] {
    const value = first(raw[LABEL_IDS_PARAM]);
    if (!value) return [];

    const ids = value
        .split(',')
        .map(Number)
        .filter((id) => Number.isInteger(id) && id >= 1);

    return [...new Set(ids)].slice(0, MAX_LABEL_IDS);
}

export function toSearchParams(query: ProjectsQuery): URLSearchParams {
    const params = new URLSearchParams();
    if (query.search) params.set('search', query.search);
    if (query.status) params.set('status', query.status);
    if (query.sortBy) params.set('sortBy', query.sortBy);
    if (query.sortOrder) params.set('sortOrder', query.sortOrder);
    if (query.page) params.set('page', String(query.page));
    return params;
}
