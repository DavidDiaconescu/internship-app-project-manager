import type { User } from '@/types/auth';

type UserIdentityVariant = 'default' | 'inverse';

type UserIdentityProps = {
    user: Pick<User, 'userName'> & Partial<Pick<User, 'userEmail'>>;
    variant?: UserIdentityVariant;
};

const VARIANT_CLASSES: Record<UserIdentityVariant, { wrapper: string; name: string; email: string }> = {
    default: {
        wrapper: 'min-w-0',
        name: 'truncate text-sm font-medium text-zinc-900',
        email: 'truncate text-sm text-zinc-500',
    },
    inverse: {
        wrapper: 'min-w-0 text-right',
        name: 'max-w-32 truncate text-sm font-semibold text-white sm:max-w-48',
        email: 'hidden max-w-48 truncate text-xs text-teal-100 sm:block',
    },
};

export function UserIdentity({ user, variant = 'default' }: UserIdentityProps) {
    const classes = VARIANT_CLASSES[variant];

    return (
        <div className={classes.wrapper}>
            <p className={classes.name}>{user.userName}</p>
            {user.userEmail && <p className={classes.email}>{user.userEmail}</p>}
        </div>
    );
}
