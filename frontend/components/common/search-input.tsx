'use client';

import { useRef, useState, useEffect } from 'react';
import { Search } from 'lucide-react';

type SearchInputProps = {
    value: string;
    label: string;
    placeholder?: string;
    onSearch: (value: string) => void;
};

const DEBOUNCE_MS = 300;

export function SearchInput({ value, label, placeholder = 'Search by name…', onSearch }: SearchInputProps) {
    const [text, setText] = useState(value);
    const [prevValue, setPrevValue] = useState(value);
    const [sentValue, setSentValue] = useState(value);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    if (value !== prevValue) {
        setPrevValue(value);
        if (value !== sentValue) {
            setText(value);
            setSentValue(value);
        }
    }

    function handleChange(next: string) {
        setText(next);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            setSentValue(next.trim());
            onSearch(next.trim());
        }, DEBOUNCE_MS);
    }

    return (
        <label className="relative flex-1">
            <span className="sr-only">{label}</span>
            <Search size={16} aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
                type="search"
                value={text}
                onChange={(event) => handleChange(event.target.value)}
                placeholder={placeholder}
                className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
            />
        </label>
    );
}
