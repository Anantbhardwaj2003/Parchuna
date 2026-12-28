// import React, { useState, useEffect } from 'react';
// import { UserPlus } from 'lucide-react';
// import { API_BASE_URL } from '../../config/api';

// interface ProfileHeaderIconProps {
//   onOpenProfile: () => void;
// }

// export const ProfileHeaderIcon: React.FC<ProfileHeaderIconProps> = ({ 
//   onOpenProfile
// }) => {
//   const [user, setUser] = useState<any>(null);

//   useEffect(() => {
//     let active = true;
//     const checkUser = async () => {
//       try {
//         const response = await fetch(`${API_BASE_URL}/api/users/me`, {
//           credentials: 'include'
//         });
//         const currentUser = response.ok ? await response.json() : null;
//         if (active) setUser(currentUser);
//       } catch {
//         if (active) setUser(null);
//       }
//     };

//     const handleAuthChange = () => { void checkUser(); };
//     void checkUser();
//     window.addEventListener('auth_change', handleAuthChange);
//     return () => {
//       active = false;
//       window.removeEventListener('auth_change', handleAuthChange);
//     };
//   }, []);

//   const needsDetailsFilled = !user;
//   const initials = user ? `${user.first_name?.[0] || ''}${user.last_name?.[0] || ''}`.toUpperCase() : 'G';

//   return (
//     <div className="flex items-center gap-1.5 shrink-0 relative">
//       {/* Improved Premium Tooltip */}
//       {needsDetailsFilled && (
//         <div className="absolute top-12 right-0 w-52 bg-white border border-rose-100 p-3 rounded-2xl shadow-[0_12px_30px_-10px_rgba(244,63,94,0.3)] z-50 animate-bounce pointer-events-none flex items-start gap-2.5">
//           {/* Arrow pointing up */}
//           <div className="absolute -top-1.5 right-3.5 w-3 h-3 bg-white border-l border-t border-rose-100 rotate-45 rounded-tl-xs"></div>
          
//           <div className="mt-0.5 bg-rose-50 text-rose-500 p-1.5 rounded-full shrink-0">
//             <UserPlus className="w-3.5 h-3.5" />
//           </div>
//           <div className="flex flex-col gap-0.5">
//             <span className="text-xs font-black text-rose-600 leading-none">Action Required</span>
//             <span className="text-[10px] text-slate-500 leading-snug font-medium">Tap here to setup your delivery address and personal profile.</span>
//           </div>
//         </div>
//       )}

//       <div className="relative flex items-center justify-center">
//         {/* Rotating Ring Indicator */}
//         {needsDetailsFilled && (
//           <>
//             <div className="absolute -inset-1 rounded-full border border-rose-100"></div>
//             <div className="absolute -inset-1 rounded-full border-2 border-rose-500 border-r-transparent border-b-transparent animate-spin duration-1000"></div>
//           </>
//         )}

//         <button
//           onClick={onOpenProfile}
//           className={`w-8 h-8 rounded-full border font-extrabold text-xs flex items-center justify-center shadow-2xs transition-colors relative z-10 ${
//             user ? 'bg-linear-to-tr from-[#0b5c38] to-emerald-600 text-white border-emerald-800' : 'bg-emerald-100/90 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
//           }`}
//           title="My Account"
//         >
//           {initials}
//         </button>
//       </div>
//     </div>
//   );
// };

import React, { useState, useEffect } from 'react';
import { UserPlus } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

interface ProfileHeaderIconProps {
  onOpenProfile: () => void;
}

interface MarigoldProps {
  cx: number;
  cy: number;
  scale?: number;
  tone: 'orange' | 'yellow' | 'deepOrange';
}

const RealisticMarigold: React.FC<MarigoldProps> = ({ cx, cy, scale = 1, tone }) => {
  const palette = {
    orange: { dark: '#c2410c', mid: '#f97316', light: '#fdba74', core: '#7c2d12' },
    yellow: { dark: '#b45309', mid: '#facc15', light: '#fef08a', core: '#854d0e' },
    deepOrange: { dark: '#9a3412', mid: '#ea580c', light: '#fb923c', core: '#7c2d12' },
  }[tone];

  const outerPetals = Array.from({ length: 12 }, (_, i) => i * 30);
  const midPetals = Array.from({ length: 10 }, (_, i) => i * 36 + 15);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45 + 10);

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Dark recessed base for depth */}
      <circle r="10.5" fill={palette.dark} opacity="0.35" />

      {/* Outer ruffled petal layer */}
      {outerPetals.map((angle, i) => (
        <ellipse
          key={`o-${i}`}
          cx="0"
          cy="-6.8"
          rx="3.1"
          ry="4.2"
          fill={palette.dark}
          transform={`rotate(${angle})`}
        />
      ))}

      {/* Middle bright petal layer */}
      {midPetals.map((angle, i) => (
        <ellipse
          key={`m-${i}`}
          cx="0"
          cy="-4.8"
          rx="2.6"
          ry="3.6"
          fill={palette.mid}
          transform={`rotate(${angle})`}
        />
      ))}

      {/* Inner highlight petal layer */}
      {innerPetals.map((angle, i) => (
        <ellipse
          key={`i-${i}`}
          cx="0"
          cy="-2.6"
          rx="2"
          ry="2.5"
          fill={palette.light}
          transform={`rotate(${angle})`}
        />
      ))}

      {/* Dense flower center */}
      <circle r="2.2" fill={palette.core} opacity="0.8" />
      <circle r="1.2" fill={palette.mid} />
    </g>
  );
};

interface MangoLeafProps {
  x: number;
  y: number;
  rotate: number;
  scale?: number;
}

const RealisticMangoLeaf: React.FC<MangoLeafProps> = ({ x, y, rotate, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
    {/* Leaf blade */}
    <path
      d="M 0 0 C 5 4 7 15 0 26 C -7 15 -5 4 0 0 Z"
      fill="url(#mangoLeafGrad)"
    />
    {/* Subtle edge highlight */}
    <path
      d="M 0 1 C 3.5 5 5 14 0 24.5"
      stroke="#4ade80"
      strokeWidth="0.6"
      strokeOpacity="0.45"
      fill="none"
    />
    {/* Center midrib vein */}
    <path
      d="M 0 1 L 0 23.5"
      stroke="#14532d"
      strokeWidth="0.9"
      strokeLinecap="round"
    />
    {/* Side veins */}
    <path
      d="M 0 6 L -2.6 8.5 M 0 6 L 2.6 8.5 M 0 11 L -3.2 14 M 0 11 L 3.2 14 M 0 16 L -2.2 19 M 0 16 L 2.2 19"
      stroke="#14532d"
      strokeWidth="0.45"
      strokeOpacity="0.5"
      strokeLinecap="round"
    />
  </g>
);

const MarigoldGarland: React.FC = () => (
  <svg
    viewBox="0 0 240 62"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute -top-3.5 -right-3.5 w-52 h-14 pointer-events-none z-0 overflow-visible"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="mangoLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#16a34a" />
        <stop offset="55%" stopColor="#15803d" />
        <stop offset="100%" stopColor="#14532d" />
      </linearGradient>
      <filter id="garlandShadow" x="-10%" y="-10%" width="120%" height="140%">
        <feDropShadow dx="0" dy="2" stdDeviation="1.8" floodColor="#78350f" floodOpacity="0.22" />
      </filter>
    </defs>

    <g filter="url(#garlandShadow)">
      {/* Twisted green cotton string */}
      <path
        d="M 2 2 Q 70 40 148 25 T 238 6"
        stroke="#166534"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Mango leaves tucked behind the flowers */}
      <RealisticMangoLeaf x={32} y={13} rotate={24} scale={0.95} />
      <RealisticMangoLeaf x={78} y={26} rotate={10} scale={1.05} />
      <RealisticMangoLeaf x={118} y={28} rotate={-12} scale={1} />
      <RealisticMangoLeaf x={162} y={21} rotate={14} scale={0.98} />
      <RealisticMangoLeaf x={202} y={12} rotate={26} scale={0.9} />

      {/* Plush layered marigolds */}
      <RealisticMarigold cx={16} cy={7} scale={0.78} tone="deepOrange" />
      <RealisticMarigold cx={34} cy={14} scale={0.86} tone="yellow" />
      <RealisticMarigold cx={54} cy={22} scale={0.95} tone="orange" />
      <RealisticMarigold cx={76} cy={27} scale={0.88} tone="yellow" />
      <RealisticMarigold cx={98} cy={29} scale={0.98} tone="deepOrange" />
      <RealisticMarigold cx={120} cy={27} scale={0.9} tone="yellow" />
      <RealisticMarigold cx={142} cy={24} scale={0.95} tone="orange" />
      <RealisticMarigold cx={164} cy={20} scale={0.86} tone="yellow" />
      <RealisticMarigold cx={185} cy={15} scale={0.92} tone="deepOrange" />
      <RealisticMarigold cx={206} cy={11} scale={0.84} tone="yellow" />
      <RealisticMarigold cx={225} cy={7} scale={0.75} tone="orange" />
    </g>
  </svg>
);

export const ProfileHeaderIcon: React.FC<ProfileHeaderIconProps> = ({
  onOpenProfile
}) => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    let active = true;
    const checkUser = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/users/me`, {
          credentials: 'include'
        });
        const currentUser = response.ok ? await response.json() : null;
        if (active) setUser(currentUser);
      } catch {
        if (active) setUser(null);
      }
    };

    const handleAuthChange = () => { void checkUser(); };
    void checkUser();
    window.addEventListener('auth_change', handleAuthChange);
    return () => {
      active = false;
      window.removeEventListener('auth_change', handleAuthChange);
    };
  }, []);

  const needsDetailsFilled = !user;
  const initials = user
    ? `${user.first_name?.[0] || ''}${user.last_name?.[0] || ''}`.toUpperCase()
    : 'G';

  return (
    <div className="flex items-center gap-1.5 shrink-0 relative">
      {/* Festive Makar Sankranti Marigold Garland */}
      <MarigoldGarland />

      {/* Improved Premium Tooltip */}
      {needsDetailsFilled && (
        <div className="absolute top-12 right-0 w-52 bg-white border border-rose-100 p-3 rounded-2xl shadow-[0_12px_30px_-10px_rgba(244,63,94,0.3)] z-50 animate-bounce pointer-events-none flex items-start gap-2.5">
          {/* Arrow pointing up */}
          <div className="absolute -top-1.5 right-3.5 w-3 h-3 bg-white border-l border-t border-rose-100 rotate-45 rounded-tl-xs"></div>

          <div className="mt-0.5 bg-rose-50 text-rose-500 p-1.5 rounded-full shrink-0">
            <UserPlus className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-black text-rose-600 leading-none">Action Required</span>
            <span className="text-[10px] text-slate-500 leading-snug font-medium">
              Tap here to setup your delivery address and personal profile.
            </span>
          </div>
        </div>
      )}

      <div className="relative flex items-center justify-center z-10">
        {/* Rotating Ring Indicator */}
        {needsDetailsFilled && (
          <>
            <div className="absolute -inset-1 rounded-full border border-rose-100"></div>
            <div className="absolute -inset-1 rounded-full border-2 border-rose-500 border-r-transparent border-b-transparent animate-spin duration-1000"></div>
          </>
        )}

        <button
          onClick={onOpenProfile}
          className={`w-8 h-8 rounded-full border font-extrabold text-xs flex items-center justify-center shadow-2xs transition-colors relative z-10 ${
            user
              ? 'bg-linear-to-tr from-[#0b5c38] to-emerald-600 text-white border-emerald-800'
              : 'bg-emerald-100/90 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
          }`}
          title="My Account"
        >
          {initials}
        </button>
      </div>
    </div>
  );
};
