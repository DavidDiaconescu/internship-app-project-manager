import { SelectField } from '@/components/common/form/select-field';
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
        <SelectField
            label="Sort"
            value={`${sortBy}-${sortOrder}`}
            options={SORT_OPTIONS}
            onChange={(value) => {
                const option = SORT_OPTIONS.find((o) => o.value === value);
                if (option) onChange(option.sortBy, option.sortOrder);
            }}
        />
    );
}
