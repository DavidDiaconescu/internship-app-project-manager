import { formatDuration } from '@/lib/common/format-duration';
import type { AgingTask } from '@/types/analytics';

type WorkItemAgeListProps = {
    tasks: AgingTask[];
};

export function WorkItemAgeList({ tasks }: WorkItemAgeListProps) {
    if (tasks.length === 0) return <p className="text-sm text-zinc-500">No tasks in progress right now.</p>;

    return (
        <ol className="flex flex-col divide-y divide-zinc-100">
            {tasks.map((task) => (
                <li key={task.taskId} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <span className="min-w-0 truncate text-zinc-900">{task.taskName}</span>
                    <span className="shrink-0 text-zinc-600 tabular-nums">{formatDuration(task.ageMinutes)}</span>
                </li>
            ))}
        </ol>
    );
}
