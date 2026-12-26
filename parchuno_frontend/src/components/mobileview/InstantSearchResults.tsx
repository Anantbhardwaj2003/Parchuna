import React from 'react';
import { ArrowLeft, Search, X, TrendingUp } from 'lucide-react';
import type { Product } from '../../types/grocery';

interface InstantSearchResultsProps {
  mobileSearchQuery: string;
  setMobileSearchQuery: (query: string) => void;
  setCurrentScreen: (screen: any) => void;
  searchResults: Product[];
  renderProductCard: (product: Product) => React.ReactNode;
}

export const InstantSearchResults: React.FC<InstantSearchResultsProps> = ({
  mobileSearchQuery,
  setMobileSearchQuery,
  setCurrentScreen,
  searchResults,
  renderProductCard
}) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Active Search Header */}
      <div className="p-3 border-b border-slate-100 flex items-center gap-2 shrink-0">
        <button
          onClick={() => {
            setMobileSearchQuery('');
            setCurrentScreen('home');
          }}
          className="p-1 rounded-full hover:bg-slate-100 text-slate-700"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl border border-emerald-600/30">
          <Search className="w-4 h-4 text-emerald-700 shrink-0" />
          <input
            type="text"
            autoFocus
            value={mobileSearchQuery}
            onChange={(e) => setMobileSearchQuery(e.target.value)}
            placeholder="Search products, brands, essentials..."
            className="w-full bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          {mobileSearchQuery && (
            <button onClick={() => setMobileSearchQuery('')} className="p-0.5 text-slate-400">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Suggestions / Trending Tags */}
      {!mobileSearchQuery && (
        <div className="p-4 space-y-3">
          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            Trending Searches in Greater Faridabad
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              'Farm Tomatoes',
              'Amul Milk',
              'Brown Eggs',
              'Aashirvaad Atta',
              'Basmati Rice',
              'Fresh Bananas',
              'Lays Chips',
              'Coca Cola'
            ].map((term) => (
              <button
                key={term}
                onClick={() => setMobileSearchQuery(term)}
                className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full text-xs font-semibold text-slate-700 hover:border-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                <TrendingUp className="w-3 h-3 text-emerald-600" />
                <span>{term}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search Result Items */}
      {mobileSearchQuery && (
        <div className="flex-1 overflow-y-auto p-3 space-y-2 pb-28 scrollbar-none">
          <p className="text-[11px] text-slate-400 font-medium px-1">
            Found {searchResults.length} items for &ldquo;{mobileSearchQuery}&rdquo;
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            {searchResults.map((prod) => renderProductCard(prod))}
          </div>

          {searchResults.length === 0 && (
            <div className="py-16 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-bold text-slate-800">No products found</h4>
              <p className="text-[10px] text-slate-400">
                Check spelling or search for common grocery essentials.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
