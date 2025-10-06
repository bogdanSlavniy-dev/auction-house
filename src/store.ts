import { create } from 'zustand';
import type { AuctionItem } from './types';

export type SortKey = 'relevance' | 'priceAsc' | 'priceDesc' | 'endingSoon';

type State = {
  items: AuctionItem[];
  loading: boolean;
  error?: string;
  query: string;
  category: string | 'all';
  minPrice?: number;
  maxPrice?: number;
  sort: SortKey;
  dark: boolean;
  watchlist: Set<number>;
};

type Actions = {
  setItems: (items: AuctionItem[]) => void;
  setLoading: (v: boolean) => void;
  setError: (e?: string) => void;
  setQuery: (q: string) => void;
  setCategory: (c: State['category']) => void;
  setPriceRange: (min?: number, max?: number) => void;
  setSort: (s: SortKey) => void;
  toggleDark: () => void;
  toggleWatch: (id: number) => void;
};

export const useStore = create<State & Actions>((set) => ({
  items: [],
  loading: false,
  query: '',
  category: 'all',
  sort: 'relevance',
  dark: (() => localStorage.getItem('dark-mode') === '1')(),
  watchlist: new Set<number>(JSON.parse(localStorage.getItem('watchlist') || '[]')),

  setItems: (items) => set({ items }),
  setLoading: (v) => set({ loading: v }),
  setError: (e) => set({ error: e }),
  setQuery: (q) => set({ query: q }),
  setCategory: (c) => set({ category: c }),
  setPriceRange: (min, max) => set({ minPrice: min, maxPrice: max }),
  setSort: (s) => set({ sort: s }),
  toggleDark: () =>
    set((s) => {
      const v = !s.dark;
      localStorage.setItem('dark-mode', v ? '1' : '0');
      return { dark: v };
    }),
  toggleWatch: (id) =>
    set((s) => {
      const next = new Set(s.watchlist);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem('watchlist', JSON.stringify(Array.from(next)));
      return { watchlist: next };
    }),
}));
