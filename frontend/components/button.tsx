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
    inverse: 'bg-white font-semibold text-teal-900 hover:bg-teal-50 focus-visible:outline-white',
};

// default "button": never submits a form by accident
export function Button({ variant = 'primary', type = 'button', className = '', ...props }: ButtonProps) {
    return <button type={type} className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props} />;
}
