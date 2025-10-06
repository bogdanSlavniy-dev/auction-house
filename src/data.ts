import type { AuctionItem } from './types';

export async function fetchLots(): Promise<AuctionItem[]> {
  const cacheKey = 'lots-cache-v1';
  const cached = sessionStorage.getItem(cacheKey);
  if (cached) return JSON.parse(cached);
  const res = await fetch('/api/lots');
  if (!res.ok) throw new Error('Failed to fetch lots');
  const json: AuctionItem[] = await res.json();
  sessionStorage.setItem(cacheKey, JSON.stringify(json));
  return json;
}
