import type { CommentUser } from '@/types/comments';

const AVATAR_COLORS = [
    'bg-teal-100 text-teal-800',
    'bg-indigo-100 text-indigo-800',
    'bg-amber-100 text-amber-800',
    'bg-rose-100 text-rose-800',
    'bg-sky-100 text-sky-800',
    'bg-emerald-100 text-emerald-800',
    'bg-violet-100 text-violet-800',
    'bg-orange-100 text-orange-800',
];

function getInitials(userName: string): string {
    const initials = userName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');
    return initials || '?';
}

type AvatarProps = {
    user: CommentUser;
};

export function Avatar({ user }: AvatarProps) {
    return (
        <span
            aria-hidden="true"
            className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                AVATAR_COLORS[user.userId % AVATAR_COLORS.length]
            }`}
        >
            {getInitials(user.userName)}
        </span>
    );
}
