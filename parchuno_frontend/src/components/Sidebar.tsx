import React from 'react';
import {
  Home,
  LayoutGrid,
  Apple,
  Milk,
  Cookie,
  Coffee,
  Sparkles,
  HeartPulse,
  Baby,
  Croissant,
  Snowflake,
  Activity,
  Tag,
  Package,
  Heart,
  Headphones,
  Sprout
} from 'lucide-react';
import { DeliveryScooterVisual } from './GroceryVisuals';

interface SidebarProps {
  currentCategory: string;
  onSelectCategory: (categoryId: string) => void;
  onOpenOrders: () => void;
  onOpenSaved: () => void;
  onOpenDeals: () => void;
  onOpenSupport: () => void;
  savedCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentCategory,
  onSelectCategory,
  onOpenOrders,
  onOpenSaved,
  onOpenDeals,
  onOpenSupport,
  savedCount
}) => {
  const categoryNav = [
    { id: 'all', label: 'All Categories', icon: LayoutGrid },
    { id: 'fruits-veg', label: 'Fruits & Vegetables', icon: Apple },
    { id: 'dairy-eggs', label: 'Dairy & Eggs', icon: Milk },
    { id: 'snacks', label: 'Snacks & Packaged Food', icon: Cookie },
    { id: 'beverages', label: 'Beverages', icon: Coffee },
    { id: 'household', label: 'Household Essentials', icon: Sparkles },
    { id: 'personal', label: 'Personal Care', icon: HeartPulse },
    { id: 'baby-care', label: 'Baby Care', icon: Baby },
    { id: 'bakery', label: 'Bakery & Biscuits', icon: Croissant },
    { id: 'frozen', label: 'Frozen Foods', icon: Snowflake },
    { id: 'health', label: 'Health & Wellness', icon: Activity }
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-100 flex flex-col shrink-0 min-h-screen sticky top-0 select-none">
      {/* Brand Header */}
      <div className="p-5 pb-4 border-b border-slate-50 flex items-center gap-2.5 cursor-pointer" onClick={() => onSelectCategory('all')}>
        <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-sm shadow-emerald-500/20">
          <Sprout className="w-6 h-6 stroke-[2.2]" />
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="text-xl font-bold tracking-tight text-emerald-950 font-['Outfit']">Parchuno</span>
          </div>
          <span className="text-[11px] font-medium text-emerald-700 tracking-wide block -mt-1">
            Freshness • Near You
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-5 scrollbar-thin scrollbar-thumb-slate-200">
        {/* Main Home Button */}
        <div>
          <button
            onClick={() => onSelectCategory('all')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              currentCategory === 'all'
                ? 'bg-[#0b5c38] text-white shadow-sm shadow-emerald-900/10'
                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Home className="w-4 h-4 shrink-0 stroke-[2.2]" />
            <span>Home</span>
          </button>
        </div>

        {/* Categories Section */}
        <div className="space-y-1">
          {categoryNav.map((item) => {
            const Icon = item.icon;
            const isSelected = currentCategory === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectCategory(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                  isSelected
                    ? 'bg-emerald-50 text-emerald-800 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 stroke-[1.8] ${isSelected ? 'text-emerald-700' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Links Section */}
        <div className="pt-2 border-t border-slate-100">
          <p className="px-3.5 text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
            Quick Links
          </p>
          <div className="space-y-1">
            <button
              onClick={onOpenDeals}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors text-left"
            >
              <Tag className="w-4 h-4 text-slate-400 shrink-0 stroke-[1.8]" />
              <span>Offers & Deals</span>
            </button>

            <button
              onClick={onOpenOrders}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors text-left"
            >
              <div className="flex items-center gap-3 truncate">
                <Package className="w-4 h-4 text-slate-400 shrink-0 stroke-[1.8]" />
                <span>My Orders</span>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded">1 Active</span>
            </button>

            <button
              onClick={onOpenSaved}
              className="w-full flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors text-left"
            >
              <div className="flex items-center gap-3 truncate">
                <Heart className="w-4 h-4 text-slate-400 shrink-0 stroke-[1.8]" />
                <span>Saved Items</span>
              </div>
              {savedCount > 0 && (
                <span className="text-[10px] bg-rose-50 text-rose-600 font-semibold px-1.5 py-0.5 rounded-full">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenSupport}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors text-left"
            >
              <Headphones className="w-4 h-4 text-slate-400 shrink-0 stroke-[1.8]" />
              <span>Customer Support</span>
            </button>
          </div>
        </div>

        {/* Doorstep Delivery Promo Card */}
        <div className="p-3.5 rounded-2xl bg-linear-to-br from-[#ebf7ee] to-[#dcf3e1] border border-emerald-100/60 relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-xs font-bold text-emerald-950 font-['Outfit'] leading-tight">
              Freshness<br />at your doorstep
            </h4>
            <p className="text-[11px] text-emerald-700/90 mt-1 leading-snug">
              Fast delivery across Greater Faridabad Region
            </p>
          </div>
          <div className="w-28 h-18 mt-1.5 ml-auto">
            <DeliveryScooterVisual className="w-full h-full object-contain" />
          </div>
        </div>
      </div>
    </aside>
  );
};