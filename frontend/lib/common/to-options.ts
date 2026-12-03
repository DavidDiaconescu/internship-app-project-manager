export function toOptions<T extends string>(
    values: readonly T[],
    labels: Record<T, string>,
): { value: T; label: string }[] {
    return values.map((value) => ({ value, label: labels[value] }));
}
