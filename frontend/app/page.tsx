'use client';
import { useState, useEffect } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { ProjectList } from '@/components/ProjectList';
import { ProjectFormDialog } from '@/components/ProjectFormDialog';

export default function Page() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    return (
      <>
          <AppHeader onNewProject={() => setIsFormOpen(true)} />

        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <ProjectList projects={[]} onCreate={() => setIsFormOpen(true)} />
        </main>

          <ProjectFormDialog
              open={isFormOpen}
              onClose={() => setIsFormOpen(false)}
              onSubmit={() => setIsFormOpen(false)}
          />
      </>
  );
}