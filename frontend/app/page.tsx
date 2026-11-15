//we don't have use client, so this page runs on the server
import { Suspense } from 'react';
import { ProjectsView } from '@/components/projects-view';
import { listProjects } from '@/lib/projects.service';

async function ProjectsSection() {
    const data = await listProjects();
    return <ProjectsView projects={data.items} />;
}

export default function Page() {
    return (
        <Suspense  //displays "Loading proejcts..." while the list is on the way
            fallback={
                <main className="mx-auto max-w-5xl px-4 py-8 text-sm text-zinc-600 sm:px-6">
                    Loading projects…
                </main>
            }
        >
            <ProjectsSection />
        </Suspense>
    );
}