import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ProjectAnalyticsView } from '@/components/analytics/project-analytics-view';
import { parsePeriod } from '@/lib/analytics/analytics-query';
import { getProjectAnalytics } from '@/lib/analytics/analytics.service';
import { loadCurrentUser } from '@/lib/auth/current-user';
import { fallbackOnStatus } from '@/lib/common/api';
import { HTTP_STATUS } from '@/lib/common/http-status';
import { toPositiveInteger } from '@/lib/common/search-params';
import { getProject } from '@/lib/projects/projects.service';
import { getActiveSession } from '@/lib/work-sessions/work-sessions.service';

type ProjectAnalyticsPageProps = PageProps<'/projects/[projectId]/analytics'>;

// must stay inside <Suspense>
async function ProjectAnalyticsSection({ params, searchParams }: ProjectAnalyticsPageProps) {
    const projectId = toPositiveInteger((await params).projectId);
    if (projectId === undefined) notFound();

    const period = parsePeriod(await searchParams);
    const [user, { activeSession }, project] = await Promise.all([
        loadCurrentUser(),
        getActiveSession(),
        fallbackOnStatus(getProject(projectId), HTTP_STATUS.NOT_FOUND, null),
    ]);
    if (!project) notFound();

    const analytics = await getProjectAnalytics(projectId, period);

    return (
        <ProjectAnalyticsView
            user={user}
            activeSession={activeSession}
            project={project}
            period={period}
            analytics={analytics}
        />
    );
}

export default function ProjectAnalyticsPage(props: ProjectAnalyticsPageProps) {
    return (
        <Suspense
            fallback={
                <main className="mx-auto w-full max-w-3xl px-4 py-8 text-sm text-zinc-600 sm:px-6">
                    Loading analytics…
                </main>
            }
        >
            <ProjectAnalyticsSection {...props} />
        </Suspense>
    );
}
