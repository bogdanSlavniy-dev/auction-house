import { type FC, useMemo, useState } from 'react';
import { useStore } from '../store';
import type { AuctionItem } from '../types';

export const Filters: FC<{ source: AuctionItem[] }> = ({ source }) => {
  const { category, setCategory, minPrice, maxPrice, setPriceRange, sort, setSort } = useStore();

  const categories = useMemo(() => {
    const all = Array.from(new Set(source.map((x) => x.category))).sort();
    return ['all', ...all];
  }, [source]);

  const [min, setMin] = useState<string>(minPrice?.toString() ?? '');
  const [max, setMax] = useState<string>(maxPrice?.toString() ?? '');

  const applyPrice = () => {
    const mn = min ? Number(min) : undefined;
    const mx = max ? Number(max) : undefined;
    setPriceRange(mn, mx);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
      <div className="flex-1">
        <label className="text-xs opacity-70">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as any)}
          className="w-full rounded-xl border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-gray-900"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-4">
        <label className="text-xs opacity-70">Min price</label>
        <input
          value={min}
          onChange={(e) => setMin(e.target.value)}
          inputMode="numeric"
          className="w-28 rounded-xl border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-gray-900"
        />
      </div>
      <div className="flex items-center gap-4">
        <label className="text-xs opacity-70">Max price</label>
        <input
          value={max}
          onChange={(e) => setMax(e.target.value)}
          inputMode="numeric"
          className="w-28 rounded-xl border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-gray-900"
        />
      </div>
      <button
        onClick={applyPrice}
        className="rounded-xl border border-black/10 bg-gray-100 px-4 py-2 dark:border-white/10 dark:bg-gray-800"
      >
        Apply
      </button>
      <div className="flex-1" />
      <div className="flex items-center gap-4">
        <label className="text-xs opacity-70">Sort</label>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as any)}
          className="w-44 rounded-xl border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-gray-900"
        >
          <option value="relevance">Relevance</option>
          <option value="priceAsc">Price ↑</option>
          <option value="priceDesc">Price ↓</option>
          <option value="endingSoon">Ending soon</option>
        </select>
      </div>
    </div>
  );
};
