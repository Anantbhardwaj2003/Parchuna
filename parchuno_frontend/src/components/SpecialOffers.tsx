import React from 'react';
import { ArrowRight, Percent } from 'lucide-react';

interface SpecialOffersProps {
  onSelectDeal: (dealType: string) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({ onSelectDeal }) => {
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Special Offers Just for You! */}
        <div className="relative overflow-hidden rounded-3xl bg-[#eaf6ec] border border-emerald-100 p-6 flex items-center justify-between shadow-xs group">
          <div className="space-y-2.5 max-w-[58%] z-10">
            {/* Green circle % badge */}
            <div className="w-8 h-8 rounded-full bg-[#1b7a4b] text-white flex items-center justify-center font-bold text-xs shadow-xs">
              <Percent className="w-4 h-4 stroke-[2.5]" />
            </div>

            <h3 className="text-base sm:text-lg font-extrabold text-[#0e482b] font-['Outfit'] leading-tight">
              Special Offers <br />Just for You!
            </h3>

            <p className="text-xs text-slate-600 leading-snug">
              Save more on your daily essentials.
            </p>

            <button
              onClick={() => onSelectDeal('deals')}
              className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b5c38] text-white text-xs font-semibold hover:bg-[#08482b] hover:gap-2.5 transition-all cursor-pointer shadow-xs"
            >
              <span>View Deals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-sm border border-emerald-200/60 -mr-1 z-10 group-hover:scale-105 transition-transform bg-white">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80"
              alt="Fresh vegetables basket"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Card 2: Up to 50% OFF on Beverages */}
        <div className="relative overflow-hidden rounded-3xl bg-[#fff8e7] border border-amber-100 p-6 flex items-center justify-between shadow-xs group">
          <div className="space-y-2.5 max-w-[58%] z-10">
            <h3 className="text-base sm:text-lg font-extrabold text-[#2d1f0e] font-['Outfit'] leading-tight">
              Up to 50% OFF
            </h3>

            <p className="text-xs text-[#634526] font-medium leading-snug">
              on Beverages
            </p>

            <button
              onClick={() => onSelectDeal('beverages')}
              className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b5c38] text-white text-xs font-semibold hover:bg-[#08482b] hover:gap-2.5 transition-all cursor-pointer shadow-xs"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-sm border border-amber-200/60 -mr-1 z-10 group-hover:scale-105 transition-transform bg-white">
            <img
              src="https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=500&q=80"
              alt="Cold beverage bottles"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Card 3: Flat ₹100 OFF on Orders Above ₹999 */}
        <div className="relative overflow-hidden rounded-3xl bg-[#eaf6f2] border border-teal-100 p-6 flex items-center justify-between shadow-xs group">
          <div className="space-y-2.5 max-w-[58%] z-10">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0e3b33] font-['Outfit'] leading-tight">
              Flat ₹100 OFF
            </h3>

            <p className="text-xs text-[#28574e] font-medium leading-snug">
              on Orders Above ₹999
            </p>

            <button
              onClick={() => onSelectDeal('discount')}
              className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0b5c38] text-white text-xs font-semibold hover:bg-[#08482b] hover:gap-2.5 transition-all cursor-pointer shadow-xs"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-sm border border-teal-200/60 -mr-1 z-10 group-hover:scale-105 transition-transform bg-white">
            <img
              src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=500&q=80"
              alt="Fresh grocery bag"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};