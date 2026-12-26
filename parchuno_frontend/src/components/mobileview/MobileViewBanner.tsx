import React, { useState, useEffect } from 'react';
import { Zap, Sprout, Milk } from 'lucide-react';

export const MobileViewBanner: React.FC = () => {
  // Promotional Banner Index
  const [activeBannerIndex, setActiveBannerIndex] = useState<number>(0);
  const banners = [
    {
      id: 1,
      badge: '10 MIN DELIVERY',
      icon: 'zap' as const,
      title: 'Greater Faridabad Hub',
      subtitle: 'Free delivery on orders above ₹199',
      tag: 'Code: PARCHUNO50',
      bgGradient: 'from-[#0b5c38] via-[#0b5c38] to-[#128a55]',
      accentBadge: 'bg-yellow-400 text-slate-900',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      badge: 'FARM TO FORK',
      icon: 'sprout' as const,
      title: 'Fresh Morning Harvest',
      subtitle: 'Handpicked local vegetables up to 40% OFF',
      tag: 'Fresh Daily',
      bgGradient: 'from-[#14532d] via-[#166534] to-[#15803d]',
      accentBadge: 'bg-emerald-200 text-emerald-950',
      image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      badge: 'DAILY ESSENTIALS',
      icon: 'milk' as const,
      title: 'Dairy & Morning Bakery',
      subtitle: 'Fresh milk, bread & eggs at everyday lowest prices',
      tag: 'Best Prices',
      bgGradient: 'from-[#1e3a8a] via-[#1d4ed8] to-[#2563eb]',
      accentBadge: 'bg-sky-200 text-sky-950',
      image: 'https://images.unsplash.com/photo-1528750997573-59b89d56f4f7?auto=format&fit=crop&w=400&q=80'
    }
  ];

  // Auto-advance banner
  useEffect(() => {
    const bannerTimer = setInterval(() => {
      setActiveBannerIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(bannerTimer);
  }, [banners.length]);

  return (
    <div className="relative w-full h-[150px] rounded-[24px] overflow-hidden shadow-sm group">
      {banners.map((banner, idx) => (
        <div
          key={banner.id}
          className={`absolute inset-0 p-4 bg-gradient-to-br ${banner.bgGradient} flex items-center justify-between transition-all duration-700 ease-in-out ${
            activeBannerIndex === idx ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-95'
          }`}
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -translate-y-12 translate-x-12 pointer-events-none mix-blend-overlay"></div>
          <div className="absolute bottom-0 left-0 w-28 h-28 bg-black/20 rounded-full blur-xl translate-y-12 -translate-x-12 pointer-events-none"></div>

          {/* Text Content */}
          <div className="relative z-20 flex-1 pr-2 space-y-2 h-full flex flex-col justify-center">
            <div>
              <span
                className={`inline-flex items-center gap-1 text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest shadow-sm ${banner.accentBadge}`}
              >
                {banner.icon === 'zap' && <Zap className="w-2.5 h-2.5 fill-current" />}
                {banner.icon === 'sprout' && <Sprout className="w-2.5 h-2.5" />}
                {banner.icon === 'milk' && <Milk className="w-2.5 h-2.5" />}
                <span>{banner.badge}</span>
              </span>
            </div>
            <h3 className="text-xl font-black font-['Outfit'] leading-[1.1] tracking-tight text-white drop-shadow-sm">
              {banner.title}
            </h3>
            <p className="text-[11px] text-white/90 font-medium leading-snug max-w-[85%] drop-shadow-sm">
              {banner.subtitle}
            </p>
            <div className="pt-1.5">
              <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/30 shadow-xs">
                <span className="text-[10px] font-bold text-white tracking-wide">
                  {banner.tag}
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative z-20 w-[100px] h-[100px] shrink-0 flex items-center justify-center transform group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-500">
            <div className="absolute inset-0 bg-white/30 blur-2xl rounded-full scale-75"></div>
            <img
              src={banner.image}
              alt={banner.title}
              className="relative w-full h-full object-cover rounded-[18px] shadow-2xl border-[3px] border-white/20 rotate-3"
            />
          </div>
        </div>
      ))}

      {/* Indicator Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-30 bg-black/20 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveBannerIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeBannerIndex === idx ? 'w-5 bg-white shadow-sm' : 'w-1.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
