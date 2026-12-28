import React, { useState, useEffect } from 'react';
import { Zap, Sprout, Milk, Sparkles } from 'lucide-react';
import MakarSankrantiImage from '../../assets/MakarSankranti.png'; // Import your Makar Sankranti image

export const MobileViewBanner: React.FC = () => {
  // Promotional Banner Index
  const [activeBannerIndex, setActiveBannerIndex] = useState<number>(0);

  const banners = [
    {
      id: 1,
      badge: '10 MIN DELIVERY',
      icon: 'sparkles' as const,
      title: 'Happy Makar Sankranti',
      subtitle: 'Til-gud, gajak, chikki & khichdi kits in 10 mins',
      tag: 'Sankranti Deals',
      overlayGradient: 'from-[#1e3a8a] via-[#1e3a8a]/85 to-[#f59e0b]/20',
      accentBadge: 'bg-amber-400 text-slate-900',
      image: MakarSankrantiImage // Replace with your Makar Sankranti image URL
    },
    {
      id: 2,
      badge: '10 MIN DELIVERY',
      icon: 'zap' as const,
      title: 'Greater Faridabad Hub',
      subtitle: 'Free delivery on orders above ₹199',
      tag: 'Parchuna hub',
      overlayGradient: 'from-[#063d25] via-[#063d25]/90 to-[#063d25]/20',
      accentBadge: 'bg-yellow-400 text-slate-900',
      image: 'https://baifagro.com/cdn/shop/collections/1000176475.jpg?v=1756982197'
    },
    {
      id: 3,
      badge: 'FARM TO FORK',
      icon: 'sprout' as const,
      title: 'Fresh Morning Harvest',
      subtitle: 'Handpicked local vegetables up to 40% OFF',
      tag: 'Fresh Daily',
      overlayGradient: 'from-[#14532d] via-[#14532d]/90 to-[#14532d]/20',
      accentBadge: 'bg-emerald-200 text-emerald-950',
      image: 'https://images.stockcake.com/public/c/8/4/c84d2d02-87e1-4583-bc11-c8d8b262a4ae/fresh-morning-harvest-stockcake.jpg'
    },
    {
      id: 4,
      badge: 'DAILY ESSENTIALS',
      icon: 'milk' as const,
      title: 'Dairy & Morning Bakery',
      subtitle: 'Fresh milk, bread & eggs at everyday lowest prices',
      tag: 'Best Prices',
      overlayGradient: 'from-[#1e3a8a] via-[#1e3a8a]/90 to-[#1e3a8a]/20',
      accentBadge: 'bg-sky-200 text-sky-950',
      image: 'https://static.vecteezy.com/system/resources/previews/050/590/571/non_2x/a-variety-of-dairy-products-including-milk-cheese-and-butter-free-png.png'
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
    <div className="relative w-full h-39 rounded-3xl overflow-hidden shadow-sm group font-['Inter',system-ui,sans-serif]">
      {banners.map((banner, idx) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            activeBannerIndex === idx
              ? 'opacity-100 z-10 scale-100'
              : 'opacity-0 z-0 scale-105 pointer-events-none'
          }`}
        >
          {/* Full-Bleed Background Image */}
          <img
            src={banner.image}
            alt={banner.title}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />

          {/* Left-to-Right Color Gradient Overlay for Text Readability */}
          <div
            className={`absolute inset-0 bg-linear-to-r ${banner.overlayGradient}`}
          />

          {/* Text Content */}
          <div className="relative z-20 h-full px-5 py-4 flex flex-col justify-center space-y-1.5 max-w-[78%]">
            <div>
              <span
                className={`inline-flex items-center gap-1 text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs ${banner.accentBadge}`}
              >
                {banner.icon === 'sparkles' && <Sparkles className="w-2.5 h-2.5 fill-current" />}
                {banner.icon === 'zap' && <Zap className="w-2.5 h-2.5 fill-current" />}
                {banner.icon === 'sprout' && <Sprout className="w-2.5 h-2.5" />}
                {banner.icon === 'milk' && <Milk className="w-2.5 h-2.5" />}
                <span>{banner.badge}</span>
              </span>
            </div>

            <h3 className="text-xl font-bold leading-tight tracking-tight text-white drop-shadow-xs">
              {banner.title}
            </h3>

            <p className="text-[11px] text-white/90 font-medium leading-snug line-clamp-2">
              {banner.subtitle}
            </p>

            <div className="pt-1">
              <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/25">
                <span className="text-[10px] font-semibold text-white tracking-wide">
                  {banner.tag}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Indicator Dots */}
      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-30 bg-black/30 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
        {banners.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Go to banner ${idx + 1}`}
            onClick={() => setActiveBannerIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeBannerIndex === idx
                ? 'w-5 bg-white'
                : 'w-1.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
};