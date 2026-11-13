'use client';
import { useState } from 'react';
import { AppHeader } from '@/components/app-header';
import { ProjectList } from '@/components/project-list';
import { ProjectFormDialog } from '@/components/project-form-dialog';
import { mockProjects } from '@/lib/mock/projects';
import type { Project } from '@/types/project';

export default function Page() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [projects] = useState<Project[]>(mockProjects);

    return (
      <>
          <AppHeader onNewProject={() => setIsFormOpen(true)} />

        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <ProjectList projects={projects}
                         onCreate={() => setIsFormOpen(true)}
                         onDelete={() => {}}/>
        </main>

          <ProjectFormDialog
              open={isFormOpen}
              onClose={() => setIsFormOpen(false)}
              onSubmit={() => setIsFormOpen(false)}
          />
      </>
  );
}