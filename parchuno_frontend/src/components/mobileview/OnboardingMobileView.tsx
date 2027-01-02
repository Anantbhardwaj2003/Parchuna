import React from 'react';
import { ArrowRight } from 'lucide-react';

interface OnboardingMobileViewProps {
  onStartShopping: () => void;
}

export const OnboardingMobileView: React.FC<OnboardingMobileViewProps> = ({ onStartShopping }) => {
  return (
    <div className="flex-1 flex flex-col justify-between p-6 relative overflow-hidden min-h-160">
      {/* Direct Internet Background Image with Professional Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://png.pngtree.com/png-clipart/20231124/original/pngtree-shopping-basket-full-of-variety-grocery-products-png-image_13700657.png"
          alt="Fresh Farm Produce Market"
          className="w-full h-full object-cover brightness-95 saturate-150"
        />
        {/* Professional gradient overlays for supreme text readability and premium look */}
        <div className="absolute inset-0 bg-linear-to-b from-white/50 via-white/5 to-white/50" />
        <div className="absolute inset-0 bg-emerald-950/5 mix-blend-multiply" />
      </div>

      {/* Spacer for natural composition */}
      <div className="flex-1" />

      {/* Bottom Typography & Action Area */}
      <div className="relative z-10 space-y-4 text-center pb-6">
        <img
              src="/logo.png"
              alt="Parchuna"
              className="mx-auto h-20 w-20 rounded-2xl border border-slate-100 bg-white object-contain shadow-sm"
        />
        <div className="space-y-2">
          <div className="space-y-2 rounded-3xl border border-white/80 bg-white/90 p-4 shadow-lg backdrop-blur-sm">
            
            <h2 className="text-2xl font-black text-slate-950 font-['Outfit'] leading-tight">
              India&apos;s Freshest <br />
              <span className="text-[#0b5c38]">Quick Commerce App</span>
            </h2>
            <p className="text-sm text-slate-800 max-w-xs mx-auto font-semibold leading-relaxed">
              Farm-fresh veggies, dairy, snacks &amp; daily essentials delivered within 10–15 minutes.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={onStartShopping}
            className="w-full py-3.5 rounded-2xl bg-[#0b5c38] text-white font-extrabold text-sm shadow-lg shadow-emerald-950/30 hover:bg-[#08482b] active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Start Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};