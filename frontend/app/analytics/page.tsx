import { Suspense } from 'react';
import { MyAnalyticsView } from '@/components/analytics/my-analytics-view';
import { parseMyAnalyticsQuery } from '@/lib/analytics/analytics-query';
import { getMyAnalytics } from '@/lib/analytics/analytics.service';
import { loadCurrentUser } from '@/lib/auth/current-user';
import type { RawSearchParams } from '@/lib/common/search-params';
import { listProjectOptions } from '@/lib/projects/projects.service';
import { getActiveSession } from '@/lib/work-sessions/work-sessions.service';

type PageProps = {
    searchParams: Promise<RawSearchParams>;
};

// must stay inside <Suspense>
async function AnalyticsSection({ searchParams }: PageProps) {
    const query = parseMyAnalyticsQuery(await searchParams);
    const [user, { activeSession }, projects] = await Promise.all([
        loadCurrentUser(),
        getActiveSession(),
        listProjectOptions(),
    ]);
    const selectedProjectId = projects.some((project) => project.projectId === query.projectId)
        ? query.projectId
        : undefined;
    const analytics = await getMyAnalytics(query.period, selectedProjectId);

    return (
        <MyAnalyticsView
            user={user}
            activeSession={activeSession}
            projects={projects}
            selectedProjectId={selectedProjectId}
            period={query.period}
            analytics={analytics}
        />
    );
}

export default function AnalyticsPage({ searchParams }: PageProps) {
    return (
        <Suspense
            fallback={
                <main className="mx-auto w-full max-w-3xl px-4 py-8 text-sm text-zinc-600 sm:px-6">
                    Loading analytics…
                </main>
            }
        >
            <AnalyticsSection searchParams={searchParams} />
        </Suspense>
    );
}
