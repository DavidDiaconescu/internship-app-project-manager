import { FolderKanban } from 'lucide-react';

type AppBrandVariant = 'onDark' | 'onLight';

type AppBrandProps = {
    variant: AppBrandVariant;
    isTextHiddenOnMobile?: boolean;
};

const VARIANT_CLASSES: Record<AppBrandVariant, { icon: string; text: string }> = {
    onDark: { icon: 'bg-white text-teal-900', text: 'text-white' },
    onLight: { icon: 'bg-teal-900 text-white', text: 'text-teal-900' },
};

export function AppBrand({ variant, isTextHiddenOnMobile = false }: AppBrandProps) {
    const classes = VARIANT_CLASSES[variant];

    return (
        <div className="flex min-w-0 items-center gap-3">
            <div className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${classes.icon}`}>
                <FolderKanban size={18} strokeWidth={2.25} aria-hidden="true" />
            </div>
            <span
                className={`truncate font-display text-xl font-bold tracking-tight ${classes.text} ${isTextHiddenOnMobile ? 'hidden sm:inline' : ''}`}
            >
                Project Manager
            </span>
        </div>
    );
}
