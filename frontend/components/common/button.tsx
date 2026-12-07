import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'inverse';
type ButtonSize = 'md' | 'sm';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
};

const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const sizeClasses: Record<ButtonSize, string> = {
    md: 'h-10 px-4 text-sm',
    sm: 'h-8 px-3 text-xs',
};

const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-teal-900 font-semibold text-white hover:bg-teal-800 focus-visible:outline-teal-900',
    secondary: 'border border-zinc-300 font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-teal-900',
    outline:
        'border border-teal-900 bg-white font-semibold text-teal-900 hover:bg-teal-50 focus-visible:outline-teal-900',
    danger: 'bg-red-700 font-semibold text-white hover:bg-red-800 focus-visible:outline-red-700',
    inverse: 'bg-white font-semibold text-teal-900 hover:bg-teal-50 focus-visible:outline-white',
};

export function getButtonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md'): string {
    return `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]}`;
}

// default "button": never submits a form by accident
export function Button({ variant = 'primary', size = 'md', type = 'button', className = '', ...props }: ButtonProps) {
    return <button type={type} className={`${getButtonClasses(variant, size)} ${className}`} {...props} />;
}
