import { type FC } from 'react';
import type { AuctionItem } from '../types';
import { ItemCard } from './ItemCard';
import { Link } from 'react-router-dom';

export const CategorySection: FC<{ title: string; items: AuctionItem[]; limit?: number }> = ({
  title,
  items,
  limit = 4,
}) => {
  const slice = items.slice(0, limit);
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        {items.length > slice.length && (
          <Link
            to={`/browse?category=${encodeURIComponent(items[0]?.category || '')}`}
            className="text-emerald-600 hover:underline"
          >
            View more →
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {slice.map((it) => (
          <ItemCard key={it.id} item={it} />
        ))}
      </div>
    </section>
  );
};
