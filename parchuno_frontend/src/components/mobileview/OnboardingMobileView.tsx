import React from 'react';
import { Zap, ArrowRight } from 'lucide-react';

interface OnboardingMobileViewProps {
  onStartShopping: () => void;
}

export const OnboardingMobileView: React.FC<OnboardingMobileViewProps> = ({ onStartShopping }) => {
  return (
    <div className="flex-1 flex flex-col justify-center gap-6 p-6 bg-linear-to-b from-[#e8f7ee] via-white to-white relative overflow-hidden">
      <div className="flex flex-col items-center text-center gap-1.5">
        <div className="inline-flex items-center justify-center gap-2">
          <img
            src="/logo.png"
            alt="Parchuna"
            className="w-9 h-9 rounded-xl bg-white object-contain shadow-xs border border-slate-100"
          />
          <span className="text-3xl font-extrabold text-[#0b5c38] font-['Outfit'] tracking-tight">
            Parchuna
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 bg-emerald-100/70 text-[#0b5c38] px-2.5 py-0.5 rounded-full text-[10px] font-bold">
          <Zap className="w-3 h-3 fill-amber-500 text-amber-500" />
          <span>10-15 Min Grocery Delivery</span>
        </div>
      </div>

      <div className="relative flex items-center justify-center">
        <div className="w-64 h-64 rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative transition-all duration-500">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/047/111/354/small_2x/illustration-of-vegetable-market-vector.jpg"
            alt="App Illustration"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-md rounded-xl p-2.5 shadow-md flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-800">Greater Faridabad Hub</p>
              <p className="text-[9px] text-emerald-700 font-semibold">Active Dark Store • Sectors 75–89</p>
            </div>
            <span className="bg-[#0b5c38] text-white text-[9px] font-black px-2 py-1 rounded-md">LIVE</span>
          </div>
        </div>
      </div>

      <div className="space-y-4 text-center">
        <h2 className="text-2xl font-black text-slate-900 font-['Outfit'] leading-tight">
          India&apos;s Freshest <br />
          <span className="text-[#0b5c38]">Quick Commerce App</span>
        </h2>
        <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed h-10">
          Farm-fresh veggies, dairy, snacks &amp; daily essentials delivered within 10–15 minutes.
        </p>

        <div className="space-y-2.5 pt-2">
          <button
            onClick={onStartShopping}
            className="w-full py-3.5 rounded-2xl bg-[#0b5c38] text-white font-extrabold text-sm shadow-lg shadow-emerald-950/20 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
