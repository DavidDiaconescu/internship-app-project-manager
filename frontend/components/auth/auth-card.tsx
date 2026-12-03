import Link from 'next/link';
import type { ReactNode } from 'react';
import { AppBrand } from '@/components/general/app-brand';

type AuthCardProps = {
    title: string;
    description: string;
    footerText: string;
    footerLinkLabel: string;
    footerHref: string;
    children: ReactNode;
};

export function AuthCard({ title, description, footerText, footerLinkLabel, footerHref, children }: AuthCardProps) {
    return (
        <main className="flex flex-1 items-center justify-center px-4 py-12">
            <div className="w-full max-w-sm">
                <div className="mb-6 flex justify-center">
                    <AppBrand variant="onLight" />
                </div>

                <section className="rounded-xl border border-zinc-200 bg-white shadow-sm">
                    <div className="border-b border-zinc-100 px-5 py-4">
                        <h1 className="text-lg font-semibold">{title}</h1>
                        <p className="mt-1 text-sm text-zinc-600">{description}</p>
                    </div>
                    {children}
                </section>

                <p className="mt-4 text-center text-sm text-zinc-600">
                    {footerText}{' '}
                    <Link href={footerHref} className="font-medium text-teal-800 underline hover:text-teal-900">
                        {footerLinkLabel}
                    </Link>
                </p>
            </div>
        </main>
    );
}
