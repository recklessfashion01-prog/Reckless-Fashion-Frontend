import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, Sparkles, Filter } from 'lucide-react';
import { useInventory } from '../../context/InventoryContext';
import { ProductCard } from '../../components/customer/ProductCard';
import { trackSearch } from '../../utils/metaPixel';

interface SearchResultsPageProps {
  query?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const SearchResultsPage: React.FC<SearchResultsPageProps> = ({ query = '', onNavigate }) => {
  const { products } = useInventory();
  const [searchTerm, setSearchTerm] = useState(query);
  const lastTrackedQueryRef = useRef<string>('');

  const popularTags = ['HOODIE', 'OVERSIZED', 'CARGO', 'DROP 01', 'CHAIN', 'ACID WASH', 'TEE'];

  const results = useMemo(() => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase().trim();

    return products.filter((p) => {
      if (!p.isActive) return false;
      return (
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.collection.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        (p.tagline && p.tagline.toLowerCase().includes(term)) ||
        p.colors.some((c) => c.name.toLowerCase().includes(term))
      );
    });
  }, [products, searchTerm]);

  // Debounced Meta Pixel Search event
  useEffect(() => {
    const normalized = searchTerm.trim();
    if (normalized.length < 2 || normalized.toLowerCase() === lastTrackedQueryRef.current) {
      return;
    }
    const timer = window.setTimeout(() => {
      lastTrackedQueryRef.current = normalized.toLowerCase();
      trackSearch(
        normalized,
        results.map((p) => p.id)
      );
    }, 600);
    return () => window.clearTimeout(timer);
  }, [searchTerm, results]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Search Input Bar */}
      <div className="bg-reckless-dark border border-white/15 p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono text-reckless-acid uppercase">
          <Search className="w-4 h-4" />
          <span>RECKLESS CATALOG SEARCH</span>
        </div>

        <div className="flex gap-3">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="TYPE TO SEARCH TEES, HOODIES, CARGOS, CHAINS, DROPS..."
            className="w-full bg-reckless-black border border-white/20 px-4 py-3.5 text-sm sm:text-base font-display uppercase tracking-wider text-white placeholder-white/30 focus:outline-none focus:border-white"
            autoFocus
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-3 text-reckless-muted hover:text-white border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Popular Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-2 font-mono text-xs">
          <span className="text-reckless-muted uppercase">TRENDING:</span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchTerm(tag)}
              className="px-2.5 py-1 bg-black/60 border border-white/15 text-reckless-offwhite hover:border-reckless-acid hover:text-reckless-acid transition-colors uppercase text-[11px]"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div>
        <div className="flex justify-between items-end border-b border-white/10 pb-4">
          <div>
            <h1 className="font-bebas text-3xl sm:text-4xl uppercase text-white tracking-wider">
              {searchTerm ? `SEARCH RESULTS FOR "${searchTerm.toUpperCase()}"` : 'ALL SEARCH RESULTS'}
            </h1>
            <p className="font-mono text-xs text-reckless-muted mt-1 uppercase">
              {results.length} {results.length === 1 ? 'PIECE FOUND' : 'PIECES FOUND'}
            </p>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="p-16 border border-white/10 bg-reckless-card text-center space-y-4">
          <h3 className="font-display font-bold text-xl uppercase text-white">NO RECKLESS PIECES FOUND</h3>
          <p className="font-mono text-xs text-reckless-muted max-w-sm mx-auto">
            We couldn't find any streetwear garments matching your query. Try searching for "Hoodie", "Tee", or "Cargo".
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="streetwear-btn-primary text-xs py-3 px-6 mt-2"
          >
            BROWSE ALL PIECES
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </div>
  );
};
