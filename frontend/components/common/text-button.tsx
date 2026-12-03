import type { ButtonHTMLAttributes } from 'react';

type TextButtonVariant = 'default' | 'accent' | 'danger';
type TextButtonSize = 'xs' | 'sm';

type TextButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: TextButtonVariant;
    size?: TextButtonSize;
};

const VARIANT_CLASSES: Record<TextButtonVariant, string> = {
    default: 'text-zinc-600 hover:text-zinc-900 focus-visible:outline-teal-900',
    accent: 'text-teal-800 focus-visible:outline-teal-900',
    danger: 'text-red-700 focus-visible:outline-red-700',
};

const SIZE_CLASSES: Record<TextButtonSize, string> = {
    xs: 'text-xs',
    sm: 'text-sm',
};

export function TextButton({
    variant = 'default',
    size = 'sm',
    type = 'button',
    className = '',
    ...props
}: TextButtonProps) {
    return (
        <button
            type={type}
            className={`inline-flex shrink-0 items-center gap-1 rounded font-medium hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
            {...props}
        />
    );
}
