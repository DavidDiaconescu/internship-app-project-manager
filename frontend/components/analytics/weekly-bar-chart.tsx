import { formatShortDate } from '@/lib/common/format-date';
import type { WeeklyCount } from '@/types/analytics';

type WeeklyBarChartProps = {
    weeks: WeeklyCount[];
    emptyMessage: string;
};

export function WeeklyBarChart({ weeks, emptyMessage }: WeeklyBarChartProps) {
    const maxCount = Math.max(...weeks.map((week) => week.count), 0);
    if (maxCount === 0) return <p className="text-sm text-zinc-500">{emptyMessage}</p>;

    return (
        <>
            <div className="overflow-x-auto" aria-hidden="true">
                <ol className="flex h-44 min-w-fit items-stretch gap-0.5 border-b border-zinc-200">
                    {weeks.map((week) => (
                        <li
                            key={week.weekStart}
                            className="flex w-11 flex-col items-center"
                            title={`Week of ${formatShortDate(week.weekStart)}: ${week.count} completed`}
                        >
                            <div className="flex w-full flex-1 flex-col items-center justify-end gap-1">
                                {week.count > 0 && (
                                    <span className="text-xs font-medium text-zinc-700 tabular-nums">{week.count}</span>
                                )}
                                <div
                                    className="w-6 rounded-t bg-teal-700 transition-colors hover:bg-teal-900"
                                    style={{ height: `${(week.count / maxCount) * 75}%` }}
                                />
                            </div>
                        </li>
                    ))}
                </ol>
                <ol className="flex min-w-fit gap-0.5 pt-1">
                    {weeks.map((week) => (
                        <li key={week.weekStart} className="w-11 text-center text-[11px] text-zinc-500">
                            {formatShortDate(week.weekStart)}
                        </li>
                    ))}
                </ol>
            </div>

            <table className="sr-only">
                <caption>Completed tasks per week</caption>
                <thead>
                    <tr>
                        <th scope="col">Week starting</th>
                        <th scope="col">Completed</th>
                    </tr>
                </thead>
                <tbody>
                    {weeks.map((week) => (
                        <tr key={week.weekStart}>
                            <td>{formatShortDate(week.weekStart)}</td>
                            <td>{week.count}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}
