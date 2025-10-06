import { ItemCard } from './ItemCard';
import type { AuctionItem } from '../types';
import type { FC } from 'react';

export const ItemGrid: FC<{ items: AuctionItem[] }> = ({ items }) => {
  if (!items.length) return <p className="opacity-70">No items found.</p>;
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
      {items.map((it) => (
        <ItemCard key={it.id} item={it} />
      ))}
    </div>
  );
};
