// import React from 'react';
// import { ChevronRight, ShieldCheck, Heart, Zap, Leaf, Milk, Apple, Carrot, Sprout } from 'lucide-react';
// import type { Product } from '../../types/grocery';

// interface OpenCategoriesDealsProps {
//   handleOpenCategory: (categoryId: string) => void;
//   flashDeals: Product[];
//   farmProduce: Product[];
//   dairyBakery: Product[];
//   renderProductCard: (product: Product, isHorizontal?: boolean) => React.ReactNode;
// }

// export const OpenCategoriesDeals: React.FC<OpenCategoriesDealsProps> = ({
//   handleOpenCategory,
//   flashDeals,
//   farmProduce,
//   dairyBakery,
//   renderProductCard
// }) => {
//   return (
//     <div className="space-y-4">
//       {/* HORIZONTAL SHELF 1: ⚡ SUPERFAST DEALS (10-15 MINS) */}
//       <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
//         <div className="flex items-center justify-between px-1">
//           <div className="flex flex-col gap-0.5">
//             <div className="flex items-center gap-1.5">
//               <Zap className="w-5 h-5 fill-amber-400 text-amber-500" />
//               <h3 className="text-[17px] font-black text-slate-900 font-['Outfit'] tracking-tight">
//                 Superfast deals
//               </h3>
//             </div>
//             <p className="text-[11px] text-slate-500 font-medium ml-7 leading-none">Delivering in 10-15 mins</p>
//           </div>
//           <button
//             onClick={() => handleOpenCategory('fruits-veg')}
//             className="text-[11px] font-bold text-[#0b5c38] flex items-center gap-0.5 bg-emerald-50 px-2.5 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors shadow-sm"
//           >
//             <span>See All</span>
//             <ChevronRight className="w-3.5 h-3.5" />
//           </button>
//         </div>

//         <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none px-0.5">
//           {flashDeals.map((prod) => renderProductCard(prod, true))}
//         </div>
//       </div>

//       {/* SHELF 2: FARM FRESH HARVEST (2-COLUMN GRID) */}
//       <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
//         <div className="flex items-center justify-between px-1">
//           <div className="flex flex-col gap-0.5">
//             <div className="flex items-center gap-1.5">
//               <Leaf className="w-5 h-5 text-emerald-600" />
//               <h3 className="text-[17px] font-black text-slate-900 font-['Outfit'] tracking-tight">
//                 Farm fresh vegetables
//               </h3>
//             </div>
//             <p className="text-[11px] text-slate-500 font-medium ml-7 leading-none">Sourced straight from local farms</p>
//           </div>
//           <button
//             onClick={() => handleOpenCategory('fruits-veg')}
//             className="text-[11px] font-bold text-[#0b5c38] flex items-center gap-0.5 bg-emerald-50 px-2.5 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors shadow-sm"
//           >
//             <span>See All</span>
//             <ChevronRight className="w-3.5 h-3.5" />
//           </button>
//         </div>

//         <div className="grid grid-cols-2 gap-3 px-0.5">
//           {farmProduce.slice(0, 4).map((prod) => renderProductCard(prod))}
//         </div>
//       </div>

//       {/* SHELF 3: DAIRY & BREAKFAST ESSENTIALS */}
//       <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
//         <div className="flex items-center justify-between px-1">
//           <div className="flex flex-col gap-0.5">
//             <div className="flex items-center gap-1.5">
//               <Milk className="w-5 h-5 text-sky-600" />
//               <h3 className="text-[17px] font-black text-slate-900 font-['Outfit'] tracking-tight">
//                 Dairy &amp; breakfast
//               </h3>
//             </div>
//             <p className="text-[11px] text-slate-500 font-medium ml-7 leading-none">Milk, curd, bread &amp; butter</p>
//           </div>
//           <button
//             onClick={() => handleOpenCategory('dairy-eggs')}
//             className="text-[11px] font-bold text-[#0b5c38] flex items-center gap-0.5 bg-emerald-50 px-2.5 py-1.5 rounded-lg hover:bg-emerald-100 transition-colors shadow-sm"
//           >
//             <span>See All</span>
//             <ChevronRight className="w-3.5 h-3.5" />
//           </button>
//         </div>

//         <div className="grid grid-cols-2 gap-3 px-0.5">
//           {dairyBakery.slice(0, 4).map((prod) => renderProductCard(prod))}
//         </div>
//       </div>

//       {/* TRUST BANNER */}
//       <div className="relative mt-2 overflow-hidden bg-gradient-to-r from-emerald-900 via-[#0b5c38] to-emerald-800 rounded-[24px] p-4 flex items-center gap-4 shadow-[0_8px_24px_rgba(11,92,56,0.25)]">
//         {/* Abstract Glows */}
//         <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
//         <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-black/30 rounded-full blur-xl pointer-events-none"></div>
        
//         {/* Shield Icon Container */}
//         <div className="relative z-10 w-[52px] h-[52px] rounded-[18px] bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20 shadow-inner">
//           <ShieldCheck className="w-7 h-7 text-emerald-300 drop-shadow-md" />
//         </div>
        
//         {/* Text Content */}
//         <div className="relative z-10 flex-1 pr-2">
//           <h4 className="text-[13px] font-black text-white tracking-wide font-['Outfit'] leading-tight">
//             Parchuna 100% Quality Guarantee
//           </h4>
//           <p className="text-[10px] text-emerald-50 font-medium leading-[1.3] mt-1 opacity-90">
//             Instant refund or replacement if you are unsatisfied with our fresh produce.
//           </p>
//         </div>
//       </div>

//       {/* MADE WITH LOVE BANNER */}
//       <div className="mt-4 relative overflow-hidden rounded-[24px] bg-slate-100/80 p-6 flex flex-col items-center justify-center text-center shadow-inner border border-slate-200/60">
//         {/* Subtle background icons */}
//         <Apple className="absolute top-2 left-4 w-7 h-7 text-emerald-700/15 -rotate-12 pointer-events-none" />
//         <Leaf className="absolute bottom-2 left-10 w-6 h-6 text-emerald-700/15 rotate-12 pointer-events-none" />
//         <Carrot className="absolute top-3 right-6 w-6 h-6 text-orange-600/15 rotate-45 pointer-events-none" />
//         <Sprout className="absolute bottom-2 right-4 w-7 h-7 text-emerald-700/15 -rotate-12 pointer-events-none" />
        
//         <div className="relative z-10 space-y-2">
//           <p className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] flex items-center justify-center gap-1.5">
//             Made with <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" /> in Faridabad
//           </p>
//           <p className="text-[10px] font-bold text-slate-400">
//             Delivering fresh groceries to your doorstep.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

import React from 'react';
import { ChevronRight, ShieldCheck, Heart, Zap, Leaf, Milk, Apple, Carrot, Sprout } from 'lucide-react';
import type { Product } from '../../types/grocery';

interface OpenCategoriesDealsProps {
  handleOpenCategory: (categoryId: string) => void;
  flashDeals: Product[];
  farmProduce: Product[];
  dairyBakery: Product[];
  renderProductCard: (product: Product, isHorizontal?: boolean) => React.ReactNode;
}

const TinyKiteIcon: React.FC<{ color: string; className?: string }> = ({ color, className = '' }) => (
  <svg viewBox="0 0 24 28" fill="none" className={`pointer-events-none select-none ${className}`} aria-hidden="true">
    <polygon points="12,2 21,11 12,20 3,11" fill={color} />
    <line x1="12" y1="2" x2="12" y2="20" stroke="#fde047" strokeWidth="1" />
    <path d="M 3 11 Q 12 7 21 11" stroke="#fde047" strokeWidth="1" fill="none" />
    <polygon points="12,20 15,24 9,24" fill="#facc15" />
  </svg>
);

export const OpenCategoriesDeals: React.FC<OpenCategoriesDealsProps> = ({
  handleOpenCategory,
  flashDeals,
  farmProduce,
  dairyBakery,
  renderProductCard
}) => {
  return (
    <div className="space-y-4">
      {/* HORIZONTAL SHELF 1: ⚡ SUPERFAST DEALS (10-15 MINS) */}
      <div className="bg-white rounded-3xl p-4 shadow-[0_4px_20px_rgba(217,119,6,0.06)] border border-amber-100/90 space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <Zap className="w-5 h-5 fill-amber-400 text-amber-500" />
              <h3 className="text-[17px] font-black text-[#1e3a8a] font-['Outfit'] tracking-tight">
                Superfast deals
              </h3>
            </div>
            <p className="text-[11px] text-amber-800/70 font-medium ml-7 leading-none">
              Delivering in 10-15 mins
            </p>
          </div>
          <button
            onClick={() => handleOpenCategory('fruits-veg')}
            className="text-[11px] font-bold text-[#9a3412] flex items-center gap-0.5 bg-amber-50 border border-amber-200/80 px-2.5 py-1.5 rounded-lg hover:bg-amber-100 transition-colors shadow-sm"
          >
            <span>See All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none px-0.5">
          {flashDeals.map((prod) => renderProductCard(prod, true))}
        </div>
      </div>

      {/* SHELF 2: FARM FRESH HARVEST (2-COLUMN GRID) */}
      <div className="bg-white rounded-3xl p-4 shadow-[0_4px_20px_rgba(217,119,6,0.06)] border border-amber-100/90 space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <Leaf className="w-5 h-5 text-emerald-600" />
              <h3 className="text-[17px] font-black text-[#1e3a8a] font-['Outfit'] tracking-tight">
                Farm fresh vegetables
              </h3>
            </div>
            <p className="text-[11px] text-amber-800/70 font-medium ml-7 leading-none">
              Sourced straight from local farms
            </p>
          </div>
          <button
            onClick={() => handleOpenCategory('fruits-veg')}
            className="text-[11px] font-bold text-[#9a3412] flex items-center gap-0.5 bg-amber-50 border border-amber-200/80 px-2.5 py-1.5 rounded-lg hover:bg-amber-100 transition-colors shadow-sm"
          >
            <span>See All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 px-0.5">
          {farmProduce.slice(0, 4).map((prod) => renderProductCard(prod))}
        </div>
      </div>

      {/* SHELF 3: DAIRY & BREAKFAST ESSENTIALS */}
      <div className="bg-white rounded-3xl p-4 shadow-[0_4px_20px_rgba(217,119,6,0.06)] border border-amber-100/90 space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1.5">
              <Milk className="w-5 h-5 text-sky-600" />
              <h3 className="text-[17px] font-black text-[#1e3a8a] font-['Outfit'] tracking-tight">
                Dairy &amp; breakfast
              </h3>
            </div>
            <p className="text-[11px] text-amber-800/70 font-medium ml-7 leading-none">
              Milk, curd, bread &amp; butter
            </p>
          </div>
          <button
            onClick={() => handleOpenCategory('dairy-eggs')}
            className="text-[11px] font-bold text-[#9a3412] flex items-center gap-0.5 bg-amber-50 border border-amber-200/80 px-2.5 py-1.5 rounded-lg hover:bg-amber-100 transition-colors shadow-sm"
          >
            <span>See All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 px-0.5">
          {dairyBakery.slice(0, 4).map((prod) => renderProductCard(prod))}
        </div>
      </div>

      {/* TRUST BANNER (Festive Royal Blue & Golden Yellow) */}
      <div className="relative mt-2 overflow-hidden bg-linear-to-r from-[#1e3a8a] via-[#1d4ed8] to-[#1e40af] rounded-3xl p-4 flex items-center gap-4 shadow-[0_8px_24px_rgba(30,58,138,0.28)] border border-amber-300/40">
        {/* Abstract Festive Glows */}
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-4 -bottom-4 w-24 h-24 bg-black/25 rounded-full blur-xl pointer-events-none" />

        {/* Decorative Mini Kite */}
        <TinyKiteIcon color="#f97316" className="w-6 h-7 absolute top-1.5 right-3 opacity-35 rotate-12" />

        {/* Shield Icon Container */}
        <div className="relative z-10 w-13 h-13 rounded-[18px] bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-amber-300/40 shadow-inner">
          <ShieldCheck className="w-7 h-7 text-amber-300 drop-shadow-md" />
        </div>

        {/* Text Content */}
        <div className="relative z-10 flex-1 pr-2">
          <h4 className="text-[13px] font-black text-white tracking-wide font-['Outfit'] leading-tight">
            Parchuna 100% Quality Guarantee
          </h4>
          <p className="text-[10px] text-amber-100 font-medium leading-[1.3] mt-1 opacity-95">
            Instant refund or replacement if you are unsatisfied with our fresh produce.
          </p>
        </div>
      </div>

      {/* MADE WITH LOVE BANNER (Warm Makar Sankranti Footer) */}
      <div className="mt-4 relative overflow-hidden rounded-3xl bg-linear-to-br from-amber-50 via-orange-50/60 to-sky-50/70 p-6 flex flex-col items-center justify-center text-center shadow-inner border border-amber-200/70">
        {/* Subtle festive & grocery background icons */}
        <TinyKiteIcon color="#2563eb" className="absolute top-2.5 left-4 w-6 h-7 opacity-25 -rotate-12" />
        <TinyKiteIcon color="#ea580c" className="absolute bottom-2 right-5 w-5 h-6 opacity-25 rotate-12" />
        <Apple className="absolute top-3 right-8 w-6 h-6 text-amber-700/15 rotate-12 pointer-events-none" />
        <Leaf className="absolute bottom-2 left-10 w-6 h-6 text-emerald-700/15 rotate-12 pointer-events-none" />
        <Carrot className="absolute top-7 right-4 w-5 h-5 text-orange-600/15 rotate-45 pointer-events-none" />
        <Sprout className="absolute bottom-4 left-4 w-6 h-6 text-emerald-700/15 -rotate-12 pointer-events-none" />

        <div className="relative z-10 space-y-2">
          <p className="text-xs font-black text-[#1e3a8a] uppercase tracking-[0.2em] flex items-center justify-center gap-1.5">
            Made with <Heart className="w-4 h-4 fill-rose-500 text-rose-500 animate-pulse" /> in Faridabad
          </p>
          <p className="text-[10px] font-bold text-amber-800/75">
            Wishing you a joyful Makar Sankranti — fresh groceries at your doorstep.
          </p>
        </div>
      </div>
    </div>
  );
};