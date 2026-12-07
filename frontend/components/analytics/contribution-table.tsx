import { formatDuration } from '@/lib/common/format-duration';
import type { MemberContribution } from '@/types/analytics';

type ContributionTableProps = {
    contributions: MemberContribution[];
};

export function ContributionTable({ contributions }: ContributionTableProps) {
    const maxMinutes = Math.max(...contributions.map((member) => member.workedMinutes), 0);

    return (
        <table className="w-full text-left text-sm">
            <thead>
                <tr className="border-b border-zinc-200 text-xs text-zinc-500">
                    <th scope="col" className="py-2 font-medium">
                        Member
                    </th>
                    <th scope="col" className="py-2 font-medium">
                        Tracked time
                    </th>
                    <th scope="col" className="py-2 text-right font-medium">
                        Completed
                    </th>
                </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
                {contributions.map((member) => (
                    <tr key={member.userId}>
                        <th scope="row" className="max-w-40 truncate py-2.5 pr-3 font-medium text-zinc-900">
                            {member.userName}
                        </th>
                        <td className="py-2.5 pr-3">
                            <div className="flex items-center gap-2">
                                <div className="h-2 flex-1 rounded-full bg-zinc-100" aria-hidden="true">
                                    <div
                                        className="h-2 rounded-full bg-teal-700"
                                        style={{
                                            width: `${maxMinutes === 0 ? 0 : (member.workedMinutes / maxMinutes) * 100}%`,
                                        }}
                                    />
                                </div>
                                <span className="w-16 text-right text-zinc-900 tabular-nums">
                                    {formatDuration(member.workedMinutes)}
                                </span>
                            </div>
                        </td>
                        <td className="py-2.5 text-right text-zinc-900 tabular-nums">{member.completedTasks}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
