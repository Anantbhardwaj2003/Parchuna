import React from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';
import type { Product } from '../../types/grocery';

interface CategoryViewProps {
  setActiveBottomTab: (tab: any) => void;
  setCurrentScreen: (screen: any) => void;
  selectedMobileCategory: string;
  setSelectedMobileCategory: (categoryId: string) => void;
  selectedSubFilter: string;
  setSelectedSubFilter: (filterId: string) => void;
  categoryProducts: Product[];
  renderProductCard: (product: Product) => React.ReactNode;
}

export const CategoryView: React.FC<CategoryViewProps> = ({
  setActiveBottomTab,
  setCurrentScreen,
  selectedMobileCategory,
  setSelectedMobileCategory,
  selectedSubFilter,
  setSelectedSubFilter,
  categoryProducts,
  renderProductCard
}) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Top Bar */}
      <div className="bg-white px-3 py-2.5 border-b border-slate-100 flex items-center justify-between shrink-0 shadow-[0_2px_10px_rgba(0,0,0,0.02)] z-10">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setActiveBottomTab('home');
              setCurrentScreen('home');
            }}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Parchuno"
              className="w-8 h-8 rounded-xl bg-white border border-slate-100 object-contain shadow-sm"
            />
            <div className="flex flex-col">
              <h3 className="text-[14px] font-black text-slate-900 font-['Outfit'] leading-none tracking-tight">
                All Categories
              </h3>
              <p className="text-[10px] text-emerald-700 font-bold mt-0.5 tracking-wide">PARCHUNO EXPRESS</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => setCurrentScreen('search_results')}
          className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* TWO PANE BODY: Left Vertical Rail + Right Product Catalog */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Rail (Vertical Navigation) */}
        <div className="w-[85px] bg-[#F8F9FA] border-r border-slate-200/60 overflow-y-auto py-1 shrink-0 scrollbar-none select-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedMobileCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedMobileCategory(cat.id);
                  setSelectedSubFilter('all');
                }}
                className={`w-full flex flex-col items-center py-3 px-1 relative transition-colors ${
                  isActive ? 'bg-white' : 'hover:bg-slate-200/50'
                }`}
              >
                {/* Active Indicator Bar */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-10 w-1 bg-[#0b5c38] rounded-r-full shadow-[2px_0_8px_rgba(11,92,56,0.4)]" />
                )}

                <div
                  className={`w-12 h-12 rounded-full p-[2px] mb-1.5 flex items-center justify-center overflow-hidden transition-all ${
                    isActive ? 'border-[1.5px] border-[#0b5c38] shadow-sm scale-105' : 'border border-transparent'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-white flex items-center justify-center">
                    <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" />
                  </div>
                </div>

                <span
                  className={`text-[9.5px] text-center leading-[1.1] line-clamp-2 px-1 transition-all ${
                    isActive ? 'font-black text-[#0b5c38]' : 'font-semibold text-slate-500'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Pane (Sub-filters + Product Grid) */}
        <div className="flex-1 flex flex-col overflow-hidden bg-white relative">
          {/* Sub-category Filter Tabs */}
          {selectedMobileCategory === 'fruits-veg' && (
            <div className="px-3 py-2.5 border-b border-slate-100 flex items-center gap-2 overflow-x-auto scrollbar-none shrink-0 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] z-10">
              {[
                { id: 'all', label: 'All Items' },
                { id: 'vegetables', label: 'Daily Vegetables' },
                { id: 'fruits', label: 'Fresh Fruits' }
              ].map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubFilter(sub.id)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                    selectedSubFilter === sub.id
                      ? 'bg-emerald-50 border border-emerald-200/60 text-[#0b5c38]'
                      : 'bg-white border border-slate-200/80 text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 pb-28 scrollbar-none bg-[#F8F9FA]/50">
            <div className="grid grid-cols-2 gap-3">
              {categoryProducts.map((prod) => renderProductCard(prod))}
            </div>

            {categoryProducts.length === 0 && (
              <div className="py-16 flex flex-col items-center justify-center text-center space-y-3 opacity-60">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <div>
                  <p className="text-[13px] font-black text-slate-700">No items found</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Try selecting another category or filter.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
