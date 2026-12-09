'use client';

import { AppShell } from '@/components/general/app-shell';
import { AnalyticsFilters } from '@/components/analytics/analytics-filters';
import { MyAnalyticsDashboard } from '@/components/analytics/my-analytics-dashboard';
import { useAnalyticsFilters } from '@/hooks/analytics/use-analytics-filters';
import type { User } from '@/types/auth';
import type { AnalyticsPeriod, UserAnalytics } from '@/types/analytics';
import type { ProjectOption } from '@/types/projects';
import type { ActiveSession } from '@/types/work-sessions';

type MyAnalyticsViewProps = {
    user: User;
    activeSession: ActiveSession | null;
    projects: ProjectOption[];
    selectedProjectId?: number;
    period: AnalyticsPeriod;
    analytics: UserAnalytics;
};

export function MyAnalyticsView({
    user,
    activeSession,
    projects,
    selectedProjectId,
    period,
    analytics,
}: MyAnalyticsViewProps) {
    const { setFilter, isUpdating } = useAnalyticsFilters();

    return (
        <AppShell user={user} activeSession={activeSession}>
            <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
                <div>
                    <h1 className="text-xl font-semibold text-zinc-900">My analytics</h1>
                    <p className="mt-1 text-sm text-zinc-600">
                        Your tracked time and completed tasks. Dates are in Bucharest time; leave them empty for all
                        time.
                    </p>
                </div>

                <AnalyticsFilters
                    period={period}
                    projectFilter={{ projects, selectedProjectId }}
                    isUpdating={isUpdating}
                    onChange={setFilter}
                />

                <div className={isUpdating ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
                    <MyAnalyticsDashboard analytics={analytics} />
                </div>
            </main>
        </AppShell>
    );
}
