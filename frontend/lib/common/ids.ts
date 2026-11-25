export function toggleId(ids: number[], id: number): number[] {
    return ids.includes(id) ? ids.filter((current) => current !== id) : [...ids, id];
}

export function haveSameIds(a: number[], b: number[]): boolean {
    return a.length === b.length && a.every((id) => b.includes(id));
}
