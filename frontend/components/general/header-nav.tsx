'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChartColumn, FolderKanban, type LucideIcon } from 'lucide-react';
import { ANALYTICS_PATH, HOME_PATH } from '@/lib/common/routes';

type NavItem = {
    href: string;
    label: string;
    icon: LucideIcon;
};

const NAV_ITEMS: NavItem[] = [
    { href: HOME_PATH, label: 'Projects', icon: FolderKanban },
    { href: ANALYTICS_PATH, label: 'Analytics', icon: ChartColumn },
];

export function HeaderNav() {
    const pathname = usePathname();

    return (
        <nav aria-label="Main">
            <ul className="flex items-center gap-1">
                {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                    const isCurrent = pathname === href;
                    return (
                        <li key={href}>
                            <Link
                                href={href}
                                aria-current={isCurrent ? 'page' : undefined}
                                aria-label={label}
                                className={`flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                                    isCurrent
                                        ? 'bg-teal-800 text-white'
                                        : 'text-teal-100 hover:bg-teal-800 hover:text-white'
                                }`}
                            >
                                <Icon size={16} aria-hidden="true" />
                                <span className="hidden md:inline">{label}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
