import React, { useState } from 'react';
import { Search, MapPin, ChevronDown, ShoppingBag, X, Menu, Sprout } from 'lucide-react';
import type { Address } from '../types/grocery';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedAddress: Address;
  onOpenAddressModal: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  selectedAddress,
  onOpenAddressModal,
  cartCount,
  onOpenCart,
  onOpenMobileMenu
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <header className="bg-white border-b border-slate-100 px-6 py-3.5 sticky top-0 z-30 flex items-center justify-between gap-4">
      {/* Mobile/Tablet Menu Button & Brand */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-xs shadow-emerald-600/20">
            <Sprout className="w-4.5 h-4.5 stroke-[2.4]" />
          </div>
          <span className="font-extrabold text-lg text-emerald-950 font-['Outfit'] tracking-tight">Parchuno</span>
        </div>
      </div>

      {/* Brand Logo in Desktop Header (When sidebar is also present or for prominent recognition) */}
      <div className="hidden lg:flex items-center gap-2.5 mr-2 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-xs shadow-emerald-600/20">
          <Sprout className="w-4.5 h-4.5 stroke-[2.4]" />
        </div>
        <div className="flex flex-col">
          <span className="font-black text-lg text-emerald-950 font-['Outfit'] leading-none tracking-tight">
            Parchuno
          </span>
          <span className="text-[10px] font-semibold text-emerald-700 tracking-wide">
            10 MINS DELIVERY
          </span>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-2xl relative">
        <div
          className={`flex items-center gap-3 px-4 py-2.5 rounded-full border transition-all ${
            isFocused
              ? 'border-emerald-600 bg-white ring-2 ring-emerald-500/10 shadow-sm'
              : 'border-slate-200 bg-slate-50/70 hover:bg-white'
          }`}
        >
          <Search className="w-4 h-4 text-slate-400 shrink-0 stroke-[2]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Search for products, brands and more..."
            className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-200/50"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Controls: Delivery Location, Cart, User Profile */}
      <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">

        {/* Deliver To Selector */}
        <button
          onClick={onOpenAddressModal}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-colors text-left group"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-100 transition-colors">
            <MapPin className="w-4 h-4 stroke-[2]" />
          </div>
          <div className="hidden sm:block">
            <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider block">
              Deliver to
            </span>
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition-colors truncate max-w-[130px]">
                {selectedAddress.locality.split(',')[0]}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition-transform group-hover:translate-y-0.5" />
            </div>
          </div>
        </button>

        {/* Cart Icon with Counter */}
        <button
          onClick={onOpenCart}
          className="relative p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 transition-colors"
          aria-label="View shopping cart"
        >
          <ShoppingBag className="w-5 h-5 stroke-[2]" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#0b5c38] text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
              {cartCount}
            </span>
          )}
        </button>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2 pl-1 border-l border-slate-200">
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-emerald-500/20 shadow-sm cursor-pointer hover:ring-2 hover:ring-emerald-500/30 transition-all">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
              alt="User profile"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback avatar container
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="w-full h-full bg-emerald-800 text-white font-bold flex items-center justify-center text-xs">
              HR
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};