import { UserPlus } from 'lucide-react';
import { Button } from '@/components/common/button';
import { UserIdentity } from '@/components/common/user-identity';
import type { UserSummary } from '@/types/auth';

type CandidateListProps = {
    candidates: UserSummary[];
    isLoading: boolean;
    pendingUserId: number | null;
    isPending: boolean;
    onAdd: (candidate: UserSummary) => void;
};

export function CandidateList({ candidates, isLoading, pendingUserId, isPending, onAdd }: CandidateListProps) {
    return (
        <section className="flex flex-col gap-3 border-t border-zinc-100 pt-4" aria-label="People you can add">
            <h3 className="text-sm font-semibold text-zinc-900">Add people</h3>

            {isLoading ? (
                <p className="text-sm text-zinc-500" role="status">
                    Loading people…
                </p>
            ) : candidates.length === 0 ? (
                <p className="text-sm text-zinc-500">Everyone is already in this project.</p>
            ) : (
                <ul className="flex max-h-64 flex-col divide-y divide-zinc-100 overflow-y-auto">
                    {candidates.map((candidate) => (
                        <li key={candidate.userId} className="flex items-center justify-between gap-3 py-2.5">
                            <UserIdentity user={candidate} />
                            <Button
                                variant="secondary"
                                onClick={() => onAdd(candidate)}
                                disabled={isPending}
                                aria-label={`Add ${candidate.userName} (${candidate.userEmail})`}
                                aria-busy={pendingUserId === candidate.userId}
                            >
                                <UserPlus size={16} aria-hidden="true" />
                                {pendingUserId === candidate.userId ? 'Adding…' : 'Add'}
                            </Button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
