import { PROJECT_STATUSES, STATUS_LABELS, type ProjectStatus } from '@/types/projects';

type StatusFilterProps = {
    value: ProjectStatus | undefined;
    onChange: (value: ProjectStatus | undefined) => void;
};

export function StatusFilter({ value, onChange }: StatusFilterProps) {
    return (
        <label className="flex items-center gap-2 text-sm">
            <span className="text-zinc-600">Status</span>
            <select
                value={value ?? ''}
                onChange={(event) => onChange((event.target.value || undefined) as ProjectStatus | undefined)}
                className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
                <option value="">All</option>
                {PROJECT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                        {STATUS_LABELS[status]}
                    </option>
                ))}
            </select>
        </label>
    );
}
