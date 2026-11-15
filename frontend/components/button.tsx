// NEW: the shared button. The size, shape and focus/disabled styles live here once;
// each variant only adds its colours, so the same classes are no longer copied into every component
import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'inverse';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
};

const baseClasses =
    'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-teal-900 font-semibold text-white hover:bg-teal-800 focus-visible:outline-teal-900',
    secondary: 'border border-zinc-300 font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-teal-900',
    danger: 'bg-red-700 font-semibold text-white hover:bg-red-800 focus-visible:outline-red-700',
    inverse: 'bg-white font-semibold text-teal-900 hover:bg-teal-50 focus-visible:outline-white', // on the dark header
};

// type defaults to "button", so a button inside a form doesn't submit it by accident; pass type="submit" when it should
export function Button({ variant = 'primary', type = 'button', className = '', ...props }: ButtonProps) {
    return <button type={type} className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props} />;
}
