import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SearchBar } from './SearchBar';
import { Toggle } from './Toggle';
import { useStore } from '../store';

export const Header: React.FC = () => {
  const { query, setQuery, dark, toggleDark } = useStore();
  const navigate = useNavigate();
  const loc = useLocation();

  const onSearch = (v: string) => {
    setQuery(v);
    if (!loc.pathname.startsWith('/browse')) navigate('/browse');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-gray-950/60">
      <div className="container flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xl font-bold tracking-tight">
            🔨 Auction
          </Link>
          <nav className="hidden items-center gap-3 text-sm sm:flex">
            <Link to="/browse" className="opacity-80 hover:opacity-100">
              Browse
            </Link>
            <Link to="/watchlist" className="opacity-80 hover:opacity-100">
              Watchlist
            </Link>
          </nav>
        </div>
        <div className="flex-1">
          <SearchBar value={query} onChange={onSearch} />
        </div>
        <Toggle checked={dark} onChange={toggleDark} label="Dark" />
      </div>
    </header>
  );
};
