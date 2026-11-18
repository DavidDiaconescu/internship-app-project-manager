import type { LucideIcon } from 'lucide-react';

type IconButtonVariant = 'default' | 'danger';

type IconButtonProps = {
    icon: LucideIcon;
    label: string;
    onClick: () => void;
    variant?: IconButtonVariant;
    iconSize?: number;
};

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
    default: 'hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-teal-900',
    danger: 'hover:bg-red-50 hover:text-red-700 focus-visible:outline-red-700',
};

export function IconButton({ icon: Icon, label, onClick, variant = 'default', iconSize = 16 }: IconButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className={`flex size-9 items-center justify-center rounded-lg text-zinc-500 transition-colors focus-visible:outline-2 ${VARIANT_CLASSES[variant]}`}
        >
            <Icon size={iconSize} aria-hidden="true" />
        </button>
    );
}
