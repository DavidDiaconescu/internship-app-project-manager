import { ListTodo } from 'lucide-react';
import { EmptyState } from '@/components/common/empty-state';
import { StatTile } from '@/components/common/stat-tile';
import { ChartCard } from '@/components/analytics/chart-card';
import { ContributionTable } from '@/components/analytics/contribution-table';
import { WeeklyBarChart } from '@/components/analytics/weekly-bar-chart';
import { WorkItemAgeList } from '@/components/analytics/work-item-age-list';
import { formatMinutesOrDash, formatPercentOrDash } from '@/lib/analytics/analytics-format';
import type { ProjectAnalytics } from '@/types/analytics';

type ProjectAnalyticsDashboardProps = {
    analytics: ProjectAnalytics;
};

export function ProjectAnalyticsDashboard({ analytics }: ProjectAnalyticsDashboardProps) {
    if (analytics.totalTasks === 0) {
        return (
            <EmptyState
                title="No tasks yet"
                message="Add tasks to this project and track time on them to see its analytics."
                icon={<ListTodo size={22} aria-hidden="true" />}
            />
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <StatTile
                    label="Progress"
                    value={formatPercentOrDash(analytics.progressPercent)}
                    hint={`${analytics.doneTasks} of ${analytics.totalTasks} tasks done`}
                />
                <StatTile
                    label="Time per task"
                    value={formatMinutesOrDash(analytics.averageMinutesPerTask)}
                    hint="Average tracked time per task worked on"
                />
                <StatTile
                    label="Lead time"
                    value={formatMinutesOrDash(analytics.averageLeadTimeMinutes)}
                    hint="From task created to Done"
                />
                <StatTile
                    label="Cycle time"
                    value={formatMinutesOrDash(analytics.averageCycleTimeMinutes)}
                    hint="From first In progress to Done"
                />
                <StatTile
                    label="In progress"
                    value={String(analytics.workItemAge.length)}
                    hint="Tasks in progress right now"
                />
                <StatTile
                    label="Bug ratio"
                    value={formatPercentOrDash(analytics.bugRatioPercent)}
                    hint='Tasks with a label named "bug"'
                />
            </dl>

            <ChartCard title="Completed tasks per week" description="Tasks moved to Done, by week (Monday start).">
                <WeeklyBarChart weeks={analytics.throughputPerWeek} emptyMessage="No tasks completed in this period." />
            </ChartCard>

            <ChartCard
                title="Contribution"
                description="Tracked time and completed tasks per current member, in the selected period."
            >
                <ContributionTable contributions={analytics.contributions} />
            </ChartCard>

            <ChartCard title="Work item age" description="How long each task has been in progress, oldest first.">
                <WorkItemAgeList tasks={analytics.workItemAge} />
            </ChartCard>
        </div>
    );
}
