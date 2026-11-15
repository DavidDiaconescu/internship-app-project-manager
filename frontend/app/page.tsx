import { Suspense } from 'react';
import { ProjectsView } from '@/components/projects-view';
import { listProjects } from '@/lib/projects.service';
import { parseProjectsQuery, type RawSearchParams } from '@/lib/projects-query';

type PageProps = {
    searchParams: Promise<RawSearchParams>;
};

// must stay inside <Suspense>
async function ProjectsSection({ searchParams }: PageProps) {
    const query = parseProjectsQuery(await searchParams);
    const data = await listProjects(query);
    return <ProjectsView projects={data.items} query={query} />;
}

export default function Page({ searchParams }: PageProps) {
    return (
        <Suspense
            fallback={
                <main className="mx-auto max-w-5xl px-4 py-8 text-sm text-zinc-600 sm:px-6">
                    Loading projects…
                </main>
            }
        >
            <ProjectsSection searchParams={searchParams} />
        </Suspense>
    );
}
