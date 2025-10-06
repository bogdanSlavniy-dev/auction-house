import { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchLots } from '../data';
import { useStore } from '../store';
import { currency } from '../utils';
import { Countdown } from '../components/Countdown';

export default function Detail() {
  const { id } = useParams();
  const { items, setItems, setLoading, setError, toggleWatch, watchlist } = useStore();

  useEffect(() => {
    (async () => {
      if (items.length) return;
      try {
        setLoading(true);
        setItems(await fetchLots());
      } catch (e: any) {
        setError(e.message || 'Error');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const item = useMemo(() => items.find((x) => x.id === Number(id)), [items, id]);
  if (!item)
    return (
      <div className="container space-y-4 py-6">
        <p className="opacity-70">Loading item…</p>
      </div>
    );

  const watched = watchlist.has(item.id);

  return (
    <div className="container grid gap-6 py-6 lg:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-black/10 bg-white dark:border-white/10 dark:bg-gray-900">
        <img src={item.imageUrl} alt={item.title} className="h-auto w-full" />
      </div>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold">{item.title}</h1>
          <button
            onClick={() => toggleWatch(item.id)}
            className={`rounded border px-3 py-1.5 text-sm ${watched ? 'border-amber-400/50 bg-amber-400/20' : 'border-black/10 dark:border-white/10'}`}
          >
            {watched ? '★ In Watchlist' : '☆ Add to Watchlist'}
          </button>
        </div>
        <div className="opacity-80">
          {item.category} • {item.auctionHouse}
        </div>
        <div className="text-lg font-semibold">Estimated: {currency(item.estimatedValue)}</div>
        <div className="flex items-center gap-3">
          <span className="text-sm uppercase tracking-wide opacity-70">Status:</span>
          {item.status === 'live' ? (
            <span className="inline-flex items-center gap-2 font-medium text-emerald-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              Live • <Countdown endDate={item.endDate} />
            </span>
          ) : item.status === 'upcoming' ? (
            <span className="font-medium text-blue-500">Upcoming</span>
          ) : (
            <span className="font-medium text-red-500">Ended</span>
          )}
        </div>
        <p className="whitespace-pre-wrap leading-relaxed">{item.description}</p>
        <div className="pt-4">
          <Link to="/browse" className="text-emerald-600 hover:underline">
            ← Back to Browse
          </Link>
        </div>
      </div>
    </div>
  );
}
