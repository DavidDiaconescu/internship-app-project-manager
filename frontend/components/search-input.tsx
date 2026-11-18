'use client';

import { useRef, useState } from 'react';
import { Search } from 'lucide-react';

type SearchInputProps = {
    value: string;
    onSearch: (value: string) => void;
};

const DEBOUNCE_MS = 300;

export function SearchInput({ value, onSearch }: SearchInputProps) {
    const [text, setText] = useState(value);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    function handleChange(next: string) {
        setText(next);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => onSearch(next.trim()), DEBOUNCE_MS);
    }

    return (
        <label className="relative flex-1">
            <span className="sr-only">Search projects</span>
            <Search size={16} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
                type="search"
                value={text}
                onChange={(event) => handleChange(event.target.value)}
                placeholder="Search by name…"
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            />
        </label>
    );
}
