import { SelectField } from '@/components/common/form/select-field';
import { isOneOf } from '@/lib/common/search-params';
import { toOptions } from '@/lib/common/to-options';
import { PROJECT_STATUSES, STATUS_LABELS, type ProjectStatus } from '@/types/projects';

const ALL_OPTION = { value: '', label: 'All' };
const statusOptions = [ALL_OPTION, ...toOptions(PROJECT_STATUSES, STATUS_LABELS)];

type StatusFilterProps = {
    value: ProjectStatus | undefined;
    onChange: (value: ProjectStatus | undefined) => void;
};

export function StatusFilter({ value, onChange }: StatusFilterProps) {
    return (
        <SelectField
            label="Status"
            value={value ?? ALL_OPTION.value}
            options={statusOptions}
            onChange={(next) => onChange(isOneOf(PROJECT_STATUSES, next) ? next : undefined)}
        />
    );
}
