import { useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { fetchLots } from '../data';
import { useStore } from '../store';
import { useDebounce } from '../hooks/useDebounce';
import { ItemGrid } from '../components/ItemGrid';
import { Filters } from '../components/Filters';

export default function Browse() {
  const store = useStore();
  const { items, setItems, setLoading, setError, query, category, minPrice, maxPrice, sort } =
    store;

  const [params] = useSearchParams();
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    if (items.length) return;

    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchLots();
        setItems(data);
      } catch (e: any) {
        setError(e.message || 'Error');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  useEffect(() => {
    const cat = params.get('category');
    if (cat) useStore.setState({ category: cat as any });
  }, [params]);

  const filteredItems = useMemo(() => {
    const byCategory = category === 'all' ? items : items.filter((x) => x.category === category);

    const byPrice = byCategory.filter(
      (x) =>
        (minPrice == null || x.estimatedValue >= minPrice) &&
        (maxPrice == null || x.estimatedValue <= maxPrice),
    );

    const byQuery = debouncedQuery
      ? byPrice.filter((x) => {
          const q = debouncedQuery.toLowerCase();
          return (
            x.title.toLowerCase().includes(q) ||
            x.description.toLowerCase().includes(q) ||
            x.auctionHouse.toLowerCase().includes(q)
          );
        })
      : byPrice;

    const sorted = [...byQuery];
    switch (sort) {
      case 'priceAsc':
        sorted.sort((a, b) => a.estimatedValue - b.estimatedValue);
        break;
      case 'priceDesc':
        sorted.sort((a, b) => b.estimatedValue - a.estimatedValue);
        break;
      case 'endingSoon':
        sorted.sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime());
        break;
    }

    return sorted;
  }, [items, category, minPrice, maxPrice, debouncedQuery, sort]);

  return (
    <div className="container space-y-6 py-6">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-bold sm:text-2xl">Browse Items</h2>
        <Link to="/" className="text-sm text-emerald-600 hover:underline">
          Home
        </Link>
      </header>

      <Filters source={items} />
      <ItemGrid items={filteredItems} />
    </div>
  );
}
