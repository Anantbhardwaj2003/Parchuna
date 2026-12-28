// import React from 'react';
// import { ChevronRight } from 'lucide-react';

// interface ExploreCategoriesProps {
//   onCategorySelect: (categoryId: string) => void;
// }

// export const ExploreCategories: React.FC<ExploreCategoriesProps> = ({ onCategorySelect }) => {
//   return (
//     <div className="bg-white rounded-3xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
//       <div className="flex items-center justify-between px-1">
//         <h3 className="text-[16px] font-black text-slate-900 font-['Outfit'] tracking-tight">
//           Shop by category
//         </h3>
//         <button
//           onClick={() => onCategorySelect('fruits-veg')}
//           className="text-[11px] font-bold text-[#0b5c38] flex items-center gap-0.5 bg-emerald-50 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition-colors"
//         >
//           <span>See All</span>
//           <ChevronRight className="w-3.5 h-3.5" />
//         </button>
//       </div>

//       <div className="grid grid-cols-4 gap-x-2 gap-y-5">
//         {[
//           {
//             id: 'fruits-veg',
//             name: 'Vegetables & Fruits',
//             img: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=200&q=80',
//             bg: 'bg-[#E8F3EA]'
//           },
//           {
//             id: 'dairy-eggs',
//             name: 'Dairy & Breakfast',
//             img: 'https://tse3.mm.bing.net/th/id/OIP.rM_9zWrW4KXbzDk-MiW0gQHaE7?r=0&pid=Api&h=220&P=0',
//             bg: 'bg-[#EBF4FA]'
//           },
//           {
//             id: 'snacks',
//             name: 'Munchies',
//             img: 'https://i5.walmartimages.com/asr/b86d349c-3d25-49f7-8ff4-2cd494e90919.76442b0acd289546fe3ae9b82440e21f.jpeg',
//             bg: 'bg-[#FFF3E5]'
//           },
//           {
//             id: 'beverages',
//             name: 'Cold Drinks',
//             img: 'https://static.vecteezy.com/system/resources/thumbnails/040/174/391/small_2x/ai-generated-pictures-of-delicious-and-beautiful-drinks-photo.jpg',
//             bg: 'bg-[#FDEFEF]'
//           },
//           {
//             id: 'household',
//             name: 'Atta & Rice',
//             img: 'https://samruddhiatta.com/admin/uploads/variants/variant_8_1770988786_0.png',
//             bg: 'bg-[#FFF8E1]'
//           },
//           {
//             id: 'personal',
//             name: 'Personal Care',
//             img: 'https://orchidlifesciences.com/wp-content/uploads/2024/06/01-14-01-2048x1407.jpg',
//             bg: 'bg-[#F4E8FB]'
//           },
//           {
//             id: 'baby-care',
//             name: 'Baby Care',
//             img: 'https://2.bp.blogspot.com/-umLV1EzS8Os/UY_azy34hCI/AAAAAAAAI1E/GwxX2D-UmFA/s1600/TUPPERWARE_Nourishing+skin+care+from_photos.jpg',
//             bg: 'bg-[#FCE4EC]'
//           },
//           {
//             id: 'bakery',
//             name: 'Bakery & Biscuits',
//             img: 'https://tse3.mm.bing.net/th/id/OIP.74SvF59rfKqew38di6TNhAHaE7?r=0&pid=Api&h=220&P=0',
//             bg: 'bg-[#F3E5F5]'
//           }
//         ].map((cat) => (
//           <button
//             key={cat.id}
//             onClick={() => onCategorySelect(cat.id)}
//             className="flex flex-col items-center gap-1.5 active:scale-95 transition-all text-center group"
//           >
//             <div
//               className={`w-[72px] h-[72px] rounded-[22px] ${cat.bg} flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 relative`}
//             >
//               {/* Subtle top-highlight for 3D effect */}
//               <div className="absolute inset-0 rounded-[22px] bg-gradient-to-b from-white/60 to-transparent pointer-events-none"></div>
              
//               {/* Circular inset image */}
//               <div className="w-[52px] h-[52px] rounded-full overflow-hidden shadow-sm border-[2px] border-white/80 z-10 relative">
//                 <img 
//                   src={cat.img} 
//                   alt={cat.name} 
//                   className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300" 
//                 />
//               </div>
//             </div>
//             <span className="text-[10px] font-bold text-slate-700 leading-[1.15] tracking-tight w-full px-0.5 line-clamp-2">
//               {cat.name}
//             </span>
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ExploreCategoriesProps {
  onCategorySelect: (categoryId: string) => void;
}

interface MarigoldProps {
  tone: 'orange' | 'yellow' | 'deepOrange';
  className?: string;
}

const RealisticMarigoldSVG: React.FC<MarigoldProps> = ({ tone, className = '' }) => {
  const gradId = `marigold-${tone}`;
  const palette = {
    orange: { deep: '#9a3412', dark: '#c2410c', mid: '#f97316', light: '#fdba74', tip: '#ffedd5', core: '#7c2d12' },
    yellow: { deep: '#92400e', dark: '#ca8a04', mid: '#facc15', light: '#fef08a', tip: '#fefce8', core: '#713f12' },
    deepOrange: { deep: '#7c2d12', dark: '#b45309', mid: '#ea580c', light: '#fb923c', tip: '#ffedd5', core: '#431407' },
  }[tone];

  const ring1 = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
  const ring2 = Array.from({ length: 12 }, (_, i) => i * 30 + 14);
  const ring3 = Array.from({ length: 10 }, (_, i) => i * 36 + 8);
  const ring4 = Array.from({ length: 8 }, (_, i) => i * 45 + 22);

  return (
    <svg
      viewBox="-15 -15 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none drop-shadow-[0_2px_2px_rgba(120,53,15,0.28)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.core} />
          <stop offset="55%" stopColor={palette.dark} />
          <stop offset="100%" stopColor={palette.deep} />
        </radialGradient>
      </defs>

      {/* Soft recessed shadow base */}
      <circle r="12.5" fill={`url(#${gradId})`} opacity="0.32" />

      {/* Outer ruffled petal ring */}
      {ring1.map((angle, i) => (
        <ellipse
          key={`r1-${i}`}
          cx="0"
          cy="-8.2"
          rx="2.6"
          ry="4.2"
          fill={palette.deep}
          transform={`rotate(${angle})`}
        />
      ))}

      {/* Second saturated petal ring */}
      {ring2.map((angle, i) => (
        <ellipse
          key={`r2-${i}`}
          cx="0"
          cy="-6.5"
          rx="2.4"
          ry="3.6"
          fill={palette.dark}
          transform={`rotate(${angle})`}
        />
      ))}

      {/* Third bright petal ring */}
      {ring3.map((angle, i) => (
        <ellipse
          key={`r3-${i}`}
          cx="0"
          cy="-4.5"
          rx="2.1"
          ry="3.0"
          fill={palette.mid}
          transform={`rotate(${angle})`}
        />
      ))}

      {/* Inner sunlit petal tufts */}
      {ring4.map((angle, i) => (
        <ellipse
          key={`r4-${i}`}
          cx="0"
          cy="-2.5"
          rx="1.6"
          ry="2.2"
          fill={palette.light}
          transform={`rotate(${angle})`}
        />
      ))}

      {/* Dense flower center */}
      <circle r="2.2" fill={palette.core} opacity="0.85" />
      <circle r="1.1" fill={palette.tip} opacity="0.9" />
    </svg>
  );
};

interface KiteProps {
  color: string;
  accent: string;
  className?: string;
}

const RealisticKiteSVG: React.FC<KiteProps> = ({ color, accent, className = '' }) => (
  <svg
    viewBox="0 0 32 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none drop-shadow-[0_1.5px_2px_rgba(30,58,138,0.22)] ${className}`}
    aria-hidden="true"
  >
    {/* Diamond body with split shading for realism */}
    <polygon points="16,2 28,14 16,26 4,14" fill={color} />
    <polygon points="16,2 28,14 16,26" fill="#ffffff" opacity="0.16" />
    <polygon points="16,2 4,14 16,14" fill={accent} opacity="0.35" />

    {/* Bamboo spine & bow */}
    <line x1="16" y1="2" x2="16" y2="26" stroke="#fde047" strokeWidth="1.1" />
    <path d="M 4 14 Q 16 9 28 14" stroke="#fde047" strokeWidth="1.1" fill="none" />

    {/* Triangular tail */}
    <polygon points="16,26 20,32 12,32" fill={accent} />
    <path d="M 16 32 Q 14 34 17 35.5" stroke="#92400e" strokeWidth="0.7" fill="none" />
  </svg>
);

const SankrantiCardBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 400 280"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute inset-0 w-full h-full pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="skyWarmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fffbeb" />
        <stop offset="45%" stopColor="#fef3c7" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.55" />
      </linearGradient>
      <radialGradient id="sunGlow" cx="85%" cy="18%" r="48%">
        <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.45" />
        <stop offset="55%" stopColor="#fde68a" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#fffbeb" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="leafBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#16a34a" stopOpacity="0.32" />
        <stop offset="100%" stopColor="#14532d" stopOpacity="0.22" />
      </linearGradient>
    </defs>

    {/* Warm festive sky wash */}
    <rect width="400" height="280" fill="url(#skyWarmGrad)" />
    <rect width="400" height="280" fill="url(#sunGlow)" />

    {/* Subtle golden sunburst rays */}
    <g opacity="0.14" stroke="#f59e0b" strokeWidth="14" strokeLinecap="round">
      <line x1="340" y1="45" x2="210" y2="120" />
      <line x1="340" y1="45" x2="245" y2="210" />
      <line x1="340" y1="45" x2="310" y2="250" />
      <line x1="340" y1="45" x2="180" y2="35" />
    </g>

    {/* Soft background flying kites & curved manjha strings */}
    <path d="M 335 55 Q 290 120 260 280" stroke="#92400e" strokeWidth="0.7" strokeOpacity="0.18" fill="none" />
    <path d="M 75 210 Q 120 235 160 280" stroke="#1e3a8a" strokeWidth="0.7" strokeOpacity="0.16" fill="none" />

    <g transform="translate(320, 32) rotate(16) scale(0.95)" opacity="0.26">
      <polygon points="16,2 28,14 16,26 4,14" fill="#1d4ed8" />
      <line x1="16" y1="2" x2="16" y2="26" stroke="#fde047" strokeWidth="1" />
      <path d="M 4 14 Q 16 9 28 14" stroke="#fde047" strokeWidth="1" fill="none" />
      <polygon points="16,26 20,32 12,32" fill="#f97316" />
    </g>

    <g transform="translate(270, 12) rotate(-14) scale(0.62)" opacity="0.2">
      <polygon points="16,2 28,14 16,26 4,14" fill="#ea580c" />
      <polygon points="16,26 20,32 12,32" fill="#facc15" />
    </g>

    <g transform="translate(56, 192) rotate(-22) scale(0.7)" opacity="0.18">
      <polygon points="16,2 28,14 16,26 4,14" fill="#f59e0b" />
      <polygon points="16,26 20,32 12,32" fill="#2563eb" />
    </g>

    {/* Soft decorative mango leaves at bottom-left corner */}
    <path d="M -8 242 C 18 228 38 245 48 278 C 16 284 -2 268 -8 242 Z" fill="url(#leafBgGrad)" />
    <path d="M 16 266 C 36 248 62 252 78 282 C 48 288 26 282 16 266 Z" fill="url(#leafBgGrad)" />

    {/* Top-left delicate corner arc */}
    <path d="M 0 38 Q 48 24 92 0" stroke="#d97706" strokeWidth="1" strokeOpacity="0.22" fill="none" strokeDasharray="3 3" />
    {/* Bottom-right delicate marigold halo */}
    <circle cx="388" cy="268" r="56" fill="#fdba74" opacity="0.14" />
    <circle cx="14" cy="268" r="46" fill="#fde047" opacity="0.14" />
  </svg>
);

export const ExploreCategories: React.FC<ExploreCategoriesProps> = ({ onCategorySelect }) => {
  const categories = [
    {
      id: 'fruits-veg',
      name: 'Vegetables & Fruits',
      img: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=200&q=80',
      tone: 'orange' as const,
      hasKite: true,
      kiteColor: '#2563eb',
      kiteAccent: '#f97316'
    },
    {
      id: 'dairy-eggs',
      name: 'Dairy & Breakfast',
      img: 'https://tse3.mm.bing.net/th/id/OIP.rM_9zWrW4KXbzDk-MiW0gQHaE7?r=0&pid=Api&h=220&P=0',
      tone: 'yellow' as const,
      hasKite: true,
      kiteColor: '#ea580c',
      kiteAccent: '#facc15'
    },
    {
      id: 'snacks',
      name: 'Munchies',
      img: 'https://i5.walmartimages.com/asr/b86d349c-3d25-49f7-8ff4-2cd494e90919.76442b0acd289546fe3ae9b82440e21f.jpeg',
      tone: 'deepOrange' as const,
      hasKite: false
    },
    {
      id: 'beverages',
      name: 'Cold Drinks',
      img: 'https://static.vecteezy.com/system/resources/thumbnails/040/174/391/small_2x/ai-generated-pictures-of-delicious-and-beautiful-drinks-photo.jpg',
      tone: 'orange' as const,
      hasKite: false
    },
    {
      id: 'household',
      name: 'Atta & Rice',
      img: 'https://samruddhiatta.com/admin/uploads/variants/variant_8_1770988786_0.png',
      tone: 'yellow' as const,
      hasKite: true,
      kiteColor: '#dc2626',
      kiteAccent: '#fde047'
    },
    {
      id: 'personal',
      name: 'Personal Care',
      img: 'https://orchidlifesciences.com/wp-content/uploads/2024/06/01-14-01-2048x1407.jpg',
      tone: 'orange' as const,
      hasKite: false
    },
    {
      id: 'baby-care',
      name: 'Baby Care',
      img: 'https://2.bp.blogspot.com/-umLV1EzS8Os/UY_azy34hCI/AAAAAAAAI1E/GwxX2D-UmFA/s1600/TUPPERWARE_Nourishing+skin+care+from+photos.jpg',
      tone: 'deepOrange' as const,
      hasKite: false
    },
    {
      id: 'bakery',
      name: 'Bakery & Biscuits',
      img: 'https://tse3.mm.bing.net/th/id/OIP.74SvF59rfKqew38di6TNhAHaE7?r=0&pid=Api&h=220&P=0',
      tone: 'yellow' as const,
      hasKite: false
    }
  ];

  return (
    <div className="relative rounded-3xl p-4 shadow-[0_6px_24px_rgba(30,58,138,0.08)] border border-amber-200/80 overflow-hidden space-y-4">
      {/* Classic Layered SVG Makar Sankranti Background */}
      <SankrantiCardBackdrop />

      {/* Content */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-[16px] font-black text-[#1e3a8a] font-['Outfit'] tracking-tight">
            Shop by category
          </h3>
          <button
            onClick={() => onCategorySelect('fruits-veg')}
            className="text-[11px] font-bold text-[#9a3412] flex items-center gap-0.5 bg-white/85 backdrop-blur-sm border border-amber-200/90 px-2.5 py-1 rounded-lg hover:bg-amber-50 transition-colors shadow-2xs"
          >
            <span>See All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-x-2 gap-y-5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategorySelect(cat.id)}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition-all text-center group"
            >
              <div className="w-18 h-18 rounded-[22px] bg-white/80 backdrop-blur-md border border-white flex items-center justify-center shadow-[0_4px_12px_rgba(180,83,9,0.09)] group-hover:scale-105 group-hover:bg-white transition-all duration-300 relative overflow-visible">
                {/* Realistic Flying Kite Accent */}
                {cat.hasKite && cat.kiteColor && cat.kiteAccent && (
                  <RealisticKiteSVG
                    color={cat.kiteColor}
                    accent={cat.kiteAccent}
                    className="w-4.5 h-5 absolute -top-2 -left-1.5 z-20 -rotate-12"
                  />
                )}

                {/* Realistic Multi-Layered Marigold Flower Accent */}
                <RealisticMarigoldSVG
                  tone={cat.tone}
                  className="w-5.5 h-5.5 absolute -bottom-1.5 -right-1.5 z-20"
                />

                {/* Circular inset image */}
                <div className="w-13.5 h-13.5 rounded-full overflow-hidden shadow-xs border-2 border-amber-100 z-10 relative">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-800 leading-[1.15] tracking-tight w-full px-0.5 line-clamp-2 group-hover:text-[#1e3a8a] transition-colors">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};