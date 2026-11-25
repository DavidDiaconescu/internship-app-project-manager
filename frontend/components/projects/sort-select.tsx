import type { SortField, SortOrder } from '@/types/projects';

const SORT_OPTIONS: { value: string; label: string; sortBy: SortField; sortOrder: SortOrder }[] = [
    { value: 'createdAt-desc', label: 'Newest first', sortBy: 'createdAt', sortOrder: 'desc' },
    { value: 'createdAt-asc', label: 'Oldest first', sortBy: 'createdAt', sortOrder: 'asc' },
    { value: 'projectName-asc', label: 'Name A–Z', sortBy: 'projectName', sortOrder: 'asc' },
    { value: 'projectName-desc', label: 'Name Z–A', sortBy: 'projectName', sortOrder: 'desc' },
];

type SortSelectProps = {
    sortBy: SortField | undefined;
    sortOrder: SortOrder | undefined;
    onChange: (sortBy: SortField, sortOrder: SortOrder) => void;
};

export function SortSelect({ sortBy = 'createdAt', sortOrder = 'desc', onChange }: SortSelectProps) {
    return (
        <label className="flex items-center gap-2 text-sm">
            <span className="text-zinc-600">Sort</span>
            <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(event) => {
                    const option = SORT_OPTIONS.find((o) => o.value === event.target.value);
                    if (option) onChange(option.sortBy, option.sortOrder);
                }}
                className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
                {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
