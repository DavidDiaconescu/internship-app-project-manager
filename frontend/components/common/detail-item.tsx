import type { ReactNode } from 'react';

type DetailItemProps = {
    label: string;
    children: ReactNode;
};

export function DetailItem({ label, children }: DetailItemProps) {
    return (
        <div>
            <dt className="text-zinc-500">{label}</dt>
            <dd className="font-medium text-zinc-900">{children}</dd>
        </div>
    );
}
