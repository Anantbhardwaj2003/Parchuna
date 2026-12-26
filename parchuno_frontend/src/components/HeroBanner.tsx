import React from 'react';
import { ArrowRight, Sparkles, Truck, ShieldCheck, RotateCcw, Heart, Clock } from 'lucide-react';

interface HeroBannerProps {
  onShopNow: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onShopNow }) => {
  return (
    <div className="space-y-4">
      {/* Full-bleed Background Image with Gentle Opacity Overlay */}
      <div className="relative overflow-hidden rounded-3xl min-h-[360px] sm:min-h-[420px] lg:min-h-[440px] flex items-center p-6 sm:p-10 lg:p-14 shadow-md border border-slate-200/60 group">
        {/* Real Farm Produce Harvest Background Image covering the FULL banner */}
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1920&q=85"
          alt="Fresh Farm Produce"
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-1000 select-none"
        />

        {/* Gentle "Little Opacity" Overlay so the photo is fully visible yet text is crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 via-emerald-950/55 to-emerald-950/25 pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Left Text Block */}
          <div className="max-w-xl text-left space-y-4">
            {/* Pill Tag */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/30 backdrop-blur-xs text-emerald-200 text-xs font-semibold border border-white/15">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>100% Organic &amp; Farm Fresh</span>
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.16] drop-shadow-md">
              Fresh Groceries <br />
              <span className="text-emerald-300">for a Healthier You</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-emerald-50 max-w-lg leading-relaxed font-normal drop-shadow-xs">
              Farm fresh produce, daily essentials, &amp; more — delivered across Greater Faridabad Region with guaranteed freshness.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onShopNow}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-950/30 hover:gap-3.5 transition-all cursor-pointer active:scale-98"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.4]" />
              </button>

              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-black/25 backdrop-blur-xs border border-white/15 text-white text-xs font-semibold">
                <Clock className="w-4 h-4 text-emerald-300" />
                <span>15–30 Mins • Greater Faridabad</span>
              </div>
            </div>
          </div>

          {/* Right Motto: "Local Farms, Local Homes with love ♡" */}
          <div className="select-none flex flex-col items-start lg:items-end gap-3">
            <div className="bg-black/35 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-white/20 shadow-xl text-left">
              <p className="text-emerald-100 font-serif italic text-base sm:text-lg font-bold tracking-wide leading-snug">
                Local Farms
              </p>
              <p className="text-emerald-300 font-serif italic text-base sm:text-lg font-bold tracking-wide leading-snug">
                Local Homes
              </p>
              <p className="text-amber-300 font-serif italic text-xs sm:text-sm font-semibold tracking-wide flex items-center gap-1.5 mt-1">
                <span>with love</span>
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 inline animate-pulse" />
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-xl border border-white/40 shadow-md flex items-center gap-2">
              <span className="text-sm">🛍️</span>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 leading-none">Delivered in</p>
                <p className="text-xs font-extrabold text-emerald-950 font-['Outfit']">Parchuno Eco-Packs</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Highlights Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 stroke-[2]" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Fresh &amp; Quality</h4>
            <p className="text-[11px] text-slate-500">Guaranteed</p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5 stroke-[2]" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Same Day Delivery</h4>
            <p className="text-[11px] text-slate-500">(Greater Faridabad Region)</p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 stroke-[2]" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Secure Payments</h4>
            <p className="text-[11px] text-slate-500">100% Safe</p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <RotateCcw className="w-5 h-5 stroke-[2]" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">Easy Returns</h4>
            <p className="text-[11px] text-slate-500">Hassle Free</p>
          </div>
        </div>
      </div>
    </div>
  );
};