import React from 'react';
import { Search, Mic, Leaf, Milk, Cookie, CupSoda } from 'lucide-react';

interface SearchBarMobileViewProps {
  setCurrentScreen: (screen: any) => void;
  searchSuggestions: string[];
  suggestionIndex: number;
  handleOpenCategory: (categoryId: string) => void;
}

export const SearchBarMobileView: React.FC<SearchBarMobileViewProps> = ({
  setCurrentScreen,
  searchSuggestions,
  suggestionIndex,
  handleOpenCategory
}) => {
  return (
    <>
      {/* Row 2: Blinkit / Zepto Search Bar with Rotating Placeholder */}
      <div className="relative">
        <div
          onClick={() => setCurrentScreen('search_results')}
          className="flex items-center gap-2.5 px-3 py-2 bg-slate-100/90 rounded-xl border border-slate-200/80 cursor-text shadow-2xs"
        >
          <Search className="w-4 h-4 text-emerald-700 shrink-0 stroke-[2.5]" />
          <div className="flex-1 text-xs text-slate-400 truncate">
            Search &ldquo;
            <span className="text-slate-700 font-medium animate-pulse">
              {searchSuggestions[suggestionIndex]}
            </span>
            &rdquo;
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Mic className="w-3.5 h-3.5 text-slate-500" />
          </div>
        </div>
      </div>

      {/* Row 3: Quick Filter Pill Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5 text-[11px] font-semibold">
        <button
          onClick={() => handleOpenCategory('fruits-veg')}
          className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200/60 whitespace-nowrap flex items-center gap-1 shrink-0"
        >
          <Leaf className="w-3 h-3 text-emerald-700" />
          <span>Fresh Veggies</span>
        </button>
        <button
          onClick={() => handleOpenCategory('dairy-eggs')}
          className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-900 border border-sky-200/60 whitespace-nowrap flex items-center gap-1 shrink-0"
        >
          <Milk className="w-3 h-3 text-sky-700" />
          <span>Milk &amp; Eggs</span>
        </button>
        <button
          onClick={() => handleOpenCategory('snacks')}
          className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/60 whitespace-nowrap flex items-center gap-1 shrink-0"
        >
          <Cookie className="w-3 h-3 text-amber-700" />
          <span>Munchies</span>
        </button>
        <button
          onClick={() => handleOpenCategory('beverages')}
          className="px-2.5 py-1 rounded-full bg-orange-50 text-orange-900 border border-orange-200/60 whitespace-nowrap flex items-center gap-1 shrink-0"
        >
          <CupSoda className="w-3 h-3 text-orange-700" />
          <span>Cold Drinks</span>
        </button>
      </div>
    </>
  );
};
