import React from 'react';
import type { AuctionItem } from '../types';
import { currency } from '../utils';
import { Link } from 'react-router-dom';
import { Countdown } from './Countdown';
import { useStore } from '../store';

export const ItemCard: React.FC<{ item: AuctionItem }> = ({ item }) => {
  const toggleWatch = useStore((s) => s.toggleWatch);
  const watchlist = useStore((s) => s.watchlist);
  const watched = watchlist.has(item.id);

  return (
    <div className="card-hover overflow-hidden rounded-xl border border-black/5 bg-white dark:border-white/10 dark:bg-gray-900">
      <Link
        to={`/item/${item.id}`}
        className="block aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800"
      >
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </Link>
      <div className="flex flex-col gap-2 p-3 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/item/${item.id}`} className="line-clamp-2 font-semibold hover:underline">
            {item.title}
          </Link>
          <button
            onClick={() => toggleWatch(item.id)}
            className={`rounded border px-2 py-1 text-sm ${watched ? 'border-amber-400/50 bg-amber-400/20' : 'border-black/10 dark:border-white/10'}`}
          >
            {watched ? '★' : '☆'}
          </button>
        </div>
        <div className="text-sm opacity-80">
          {item.category} • {item.auctionHouse}
        </div>
        <div className="flex items-center justify-between">
          <div className="font-medium">Est. {currency(item.estimatedValue)}</div>
          {item.status === 'live' ? (
            <div className="flex items-center gap-2 text-emerald-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />{' '}
              <Countdown endDate={item.endDate} />
            </div>
          ) : item.status === 'upcoming' ? (
            <span className="text-sm text-blue-500">Upcoming</span>
          ) : (
            <span className="text-sm text-red-500">Ended</span>
          )}
        </div>
      </div>
    </div>
  );
};
