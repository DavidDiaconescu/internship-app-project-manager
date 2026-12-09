import { ChartColumn } from 'lucide-react';
import { EmptyState } from '@/components/common/empty-state';
import { StatTile } from '@/components/common/stat-tile';
import { ChartCard } from '@/components/analytics/chart-card';
import { ShareBars } from '@/components/analytics/share-bars';
import { WeeklyBarChart } from '@/components/analytics/weekly-bar-chart';
import { formatMinutesOrDash, formatPercentOrDash } from '@/lib/analytics/analytics-format';
import { formatDuration } from '@/lib/common/format-duration';
import { TASK_PRIORITY_LABELS } from '@/types/tasks';
import type { UserAnalytics } from '@/types/analytics';

type MyAnalyticsDashboardProps = {
    analytics: UserAnalytics;
};

function hasAnyData(analytics: UserAnalytics): boolean {
    return (
        analytics.averageMinutesPerTask !== null ||
        analytics.throughputPerWeek.some((week) => week.count > 0) ||
        analytics.workInProgress > 0 ||
        analytics.overdueTasks > 0
    );
}

export function MyAnalyticsDashboard({ analytics }: MyAnalyticsDashboardProps) {
    if (!hasAnyData(analytics)) {
        return (
            <EmptyState
                title="Nothing to show yet"
                message="Start a timer on a task or complete a task, and your numbers will appear here."
                icon={<ChartColumn size={22} aria-hidden="true" />}
            />
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <StatTile
                    label="Time per task"
                    value={formatMinutesOrDash(analytics.averageMinutesPerTask)}
                    hint="Average tracked time per task you worked on"
                />
                <StatTile
                    label="Time per project"
                    value={formatMinutesOrDash(analytics.averageMinutesPerProject)}
                    hint="Average tracked time per project"
                />
                <StatTile
                    label="Cycle time"
                    value={formatMinutesOrDash(analytics.averageCycleTimeMinutes)}
                    hint="From first In progress to Done, for tasks you completed"
                />
                <StatTile
                    label="In progress"
                    value={String(analytics.workInProgress)}
                    hint="Your tasks in progress right now"
                />
                <StatTile
                    label="On time"
                    value={formatPercentOrDash(analytics.onTimeDeliveryRate)}
                    hint="Completed on or before the due date"
                />
                <StatTile
                    label="Overdue"
                    value={String(analytics.overdueTasks)}
                    hint="Your open tasks past their due date"
                />
            </dl>

            <ChartCard title="Completed tasks per week" description="Tasks you moved to Done, by week (Monday start).">
                <WeeklyBarChart weeks={analytics.throughputPerWeek} emptyMessage="No tasks completed in this period." />
            </ChartCard>

            <ChartCard title="Time by priority" description="Share of your tracked time per task priority.">
                <ShareBars
                    rows={analytics.timeByPriority.map((share) => ({
                        key: share.priority,
                        label: TASK_PRIORITY_LABELS[share.priority],
                        value: formatDuration(share.minutes),
                        percent: share.percent,
                    }))}
                    emptyMessage="No tracked time in this period."
                />
            </ChartCard>
        </div>
    );
}
