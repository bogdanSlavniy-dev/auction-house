import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Details from './pages/Details';
import { Header } from './components/Header';
import { useStore } from './store';

export default function App() {
  const { dark } = useStore();
  const loc = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [dark]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [loc.pathname]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/item/:id" element={<Details />} />
          <Route path="/watchlist" element={<BrowseWatchlist />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

function BrowseWatchlist() {
  const { items, watchlist } = useStore();
  const list = items.filter((x) => watchlist.has(x.id));
  return (
    <div className="container space-y-6 py-6">
      <h2 className="text-xl font-bold sm:text-2xl">Your Watchlist</h2>
      {list.length ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {list.map((it) => (
            <div key={it.id} className="contents" />
          ))}
        </div>
      ) : (
        <p className="opacity-70">No items saved yet.</p>
      )}
    </div>
  );
}
