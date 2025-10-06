import { type FC } from 'react';

export const SearchBar: FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}> = ({ value, onChange, placeholder }) => (
  <div className="relative">
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || 'Search items...'}
      className="w-full rounded-xl border border-black/10 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-white/10 dark:bg-gray-900"
    />
    <span className="absolute right-3 top-2.5 text-sm opacity-60">⌘K</span>
  </div>
);
