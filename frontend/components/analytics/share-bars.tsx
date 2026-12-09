type ShareRow = {
    key: string;
    label: string;
    value: string;
    percent: number;
};

type ShareBarsProps = {
    rows: ShareRow[];
    emptyMessage: string;
};

export function ShareBars({ rows, emptyMessage }: ShareBarsProps) {
    if (rows.every((row) => row.percent === 0)) return <p className="text-sm text-zinc-500">{emptyMessage}</p>;

    return (
        <ul className="flex flex-col gap-3">
            {rows.map((row) => (
                <li key={row.key} className="flex flex-col gap-1">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                        <span className="text-zinc-700">{row.label}</span>
                        <span className="text-zinc-900 tabular-nums">
                            {row.value} <span className="text-zinc-500">· {row.percent}%</span>
                        </span>
                    </div>
                    <div className="h-2 rounded-full bg-zinc-100" aria-hidden="true">
                        <div className="h-2 rounded-full bg-teal-700" style={{ width: `${row.percent}%` }} />
                    </div>
                </li>
            ))}
        </ul>
    );
}
