import { useEffect, useMemo } from 'react';
import { fetchLots } from '../data';
import { useStore } from '../store';
import { CategorySection } from '../components/CategorySection';

export default function Home() {
  const { items, setItems, setLoading, setError } = useStore();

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

  const byCategory = useMemo(() => {
    const map: Record<string, typeof items> = {};
    for (const it of items) {
      if (!map[it.category]) map[it.category] = [];
      map[it.category].push(it);
    }
    return map;
  }, [items]);

  return (
    <div className="container space-y-10 py-6">
      <section className="space-y-2">
        <h2 className="text-2xl font-bold">Explore Auctions</h2>
        <p className="opacity-70">Fresh picks across categories</p>
      </section>
      {Object.entries(byCategory).map(([cat, arr]) => (
        <CategorySection key={cat} title={cat} items={arr} />
      ))}
    </div>
  );
}
