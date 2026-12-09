export type RawSearchParams = Record<string, string | string[] | undefined>;

export function firstParam(value: string | string[] | undefined): string | undefined {
    return Array.isArray(value) ? value[0] : value;
}

export function isOneOf<T extends string>(list: readonly T[], value: string | undefined): value is T {
    return value !== undefined && (list as readonly string[]).includes(value);
}

export function toPositiveInteger(value: string | undefined): number | undefined {
    const number = Number(value);
    return Number.isInteger(number) && number >= 1 ? number : undefined;
}

export function toUrlSearchParams(raw: RawSearchParams): URLSearchParams {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(raw)) {
        const first = firstParam(value);
        if (first !== undefined) params.set(key, first);
    }
    return params;
}
