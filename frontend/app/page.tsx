'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { ProjectList } from '@/components/ProjectList';
import { ProjectFormDialog } from '@/components/ProjectFormDialog';
import { mockProjects } from '@/lib/projects';
import type { Project } from '@/types/project';

export default function Page() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [projects, setProjects] = useState<Project[]>(mockProjects);

    return (
        <>
            <AppHeader onNewProject={() => setIsFormOpen(true)} />

            <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
                <ProjectList
                    projects={projects}
                    onCreate={() => setIsFormOpen(true)}
                    onEdit={() => {}}
                    onDelete={() => {}}
                />
            </main>

            <ProjectFormDialog
                open={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={() => setIsFormOpen(false)}
            />
        </>
    );
}