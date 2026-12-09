import type { ReactNode } from 'react';

type ChartCardProps = {
    title: string;
    description: string;
    children: ReactNode;
};

export function ChartCard({ title, description, children }: ChartCardProps) {
    return (
        <section className="rounded-xl border border-zinc-200 bg-white p-4" aria-label={title}>
            <h2 className="text-sm font-semibold text-zinc-900">{title}</h2>
            <p className="mt-0.5 mb-4 text-xs text-zinc-500">{description}</p>
            {children}
        </section>
    );
}
