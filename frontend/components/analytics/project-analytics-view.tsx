'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { AppShell } from '@/components/general/app-shell';
import { AnalyticsFilters } from '@/components/analytics/analytics-filters';
import { ProjectAnalyticsDashboard } from '@/components/analytics/project-analytics-dashboard';
import { useAnalyticsFilters } from '@/hooks/analytics/use-analytics-filters';
import { HOME_PATH } from '@/lib/common/routes';
import { EXPANDED_PARAM } from '@/lib/projects/projects-query';
import type { User } from '@/types/auth';
import type { AnalyticsPeriod, ProjectAnalytics } from '@/types/analytics';
import type { Project } from '@/types/projects';
import type { ActiveSession } from '@/types/work-sessions';

type ProjectAnalyticsViewProps = {
    user: User;
    activeSession: ActiveSession | null;
    project: Project;
    period: AnalyticsPeriod;
    analytics: ProjectAnalytics;
};

export function ProjectAnalyticsView({ user, activeSession, project, period, analytics }: ProjectAnalyticsViewProps) {
    const { setFilter, isUpdating } = useAnalyticsFilters();

    return (
        <AppShell user={user} activeSession={activeSession}>
            <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
                <div>
                    <Link
                        href={`${HOME_PATH}?${EXPANDED_PARAM}=${project.projectId}`}
                        className="inline-flex items-center gap-1 rounded text-sm font-medium text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-teal-900"
                    >
                        <ArrowLeft size={14} aria-hidden="true" />
                        Back to projects
                    </Link>
                    <h1 className="mt-2 text-xl font-semibold break-words text-zinc-900">
                        {project.projectName} · analytics
                    </h1>
                    <p className="mt-1 text-sm text-zinc-600">
                        The whole team&apos;s work on this project. Dates are in Bucharest time; leave them empty for
                        all time.
                    </p>
                </div>

                <AnalyticsFilters period={period} isUpdating={isUpdating} onChange={setFilter} />

                <div className={isUpdating ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
                    <ProjectAnalyticsDashboard analytics={analytics} />
                </div>
            </main>
        </AppShell>
    );
}
