type StatTileProps = {
    label: string;
    value: string;
    hint: string;
};

export function StatTile({ label, value, hint }: StatTileProps) {
    return (
        <div className="flex flex-col gap-1 rounded-xl border border-zinc-200 bg-white p-4">
            <dt className="text-sm text-zinc-600">{label}</dt>
            <dd className="text-2xl font-semibold text-zinc-900 tabular-nums">{value}</dd>
            <dd className="text-xs text-zinc-500">{hint}</dd>
        </div>
    );
}
