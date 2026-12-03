export const FIELD_CLASSES =
    'rounded-lg border px-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:ring-2';

export const SELECT_CLASSES =
    'h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100';

export function getFieldStateClasses(hasError = false): string {
    return hasError ? 'border-red-600 focus:ring-red-100' : 'border-zinc-300 focus:border-teal-700 focus:ring-teal-100';
}
