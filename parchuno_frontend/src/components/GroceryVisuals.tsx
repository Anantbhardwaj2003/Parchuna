import React from 'react';

interface VisualProps {
  className?: string;
  size?: number | string;
}

export const TomatoVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="165" rx="75" ry="12" fill="#000000" fillOpacity="0.08" />
    
    {/* Left Tomato */}
    <g transform="translate(-25, 10)">
      <circle cx="80" cy="95" r="42" fill="url(#tomatoRedGrad1)" />
      <path d="M52 65 C62 52, 90 55, 105 70 C85 70, 68 85, 52 65 Z" fill="#ffffff" fillOpacity="0.32" />
      {/* Sepal */}
      <path d="M80 54 L72 38 L81 48 L93 36 L87 50 L99 47 L85 55 Z" fill="#2d6a4f" />
      <path d="M80 50 C80 40, 83 32, 85 28" stroke="#1b4332" strokeWidth="3" strokeLinecap="round" />
    </g>

    {/* Right Tomato */}
    <g transform="translate(35, 15)">
      <circle cx="95" cy="95" r="38" fill="url(#tomatoRedGrad2)" />
      <path d="M72 70 C80 60, 102 62, 115 75 C100 75, 85 88, 72 70 Z" fill="#ffffff" fillOpacity="0.28" />
      {/* Sepal */}
      <path d="M95 58 L89 45 L97 53 L106 44 L101 55 L111 53 L99 59 Z" fill="#2d6a4f" />
    </g>

    {/* Center Dominant Tomato */}
    <g>
      <circle cx="100" cy="100" r="48" fill="url(#tomatoRedGradMain)" />
      {/* Highlight glow */}
      <ellipse cx="80" cy="74" rx="20" ry="12" transform="rotate(-25 80 74)" fill="#ffffff" fillOpacity="0.38" />
      {/* Secondary gentle highlight */}
      <ellipse cx="118" cy="118" rx="14" ry="7" transform="rotate(20 118 118)" fill="#ffffff" fillOpacity="0.12" />
      {/* Sepals / Leaf on stem */}
      <path d="M100 52 L91 32 L101 45 L114 29 L107 48 L122 43 L107 55 L116 67 L102 59 L90 70 L97 56 L83 55 Z" fill="#2d6a4f" />
      {/* Fresh Green stem */}
      <path d="M100 48 C99 35, 104 22, 110 16" stroke="#1b4332" strokeWidth="4.5" strokeLinecap="round" />
      {/* Small leaf bud on stem */}
      <path d="M104 26 C109 23, 116 26, 115 31 C109 31, 105 28, 104 26 Z" fill="#40916c" />
    </g>

    <defs>
      <radialGradient id="tomatoRedGradMain" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ff4d4d" />
        <stop offset="55%" stopColor="#e61919" />
        <stop offset="100%" stopColor="#9e0a0a" />
      </radialGradient>
      <radialGradient id="tomatoRedGrad1" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ff5e57" />
        <stop offset="60%" stopColor="#d91e18" />
        <stop offset="100%" stopColor="#870a0a" />
      </radialGradient>
      <radialGradient id="tomatoRedGrad2" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ff6b6b" />
        <stop offset="60%" stopColor="#c0392b" />
        <stop offset="100%" stopColor="#781111" />
      </radialGradient>
    </defs>
  </svg>
);

export const BananaVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="155" rx="70" ry="10" fill="#000000" fillOpacity="0.08" />
    
    {/* Banana Bunch */}
    {/* Back Banana */}
    <path
      d="M35 115 C55 142, 115 146, 160 95 C145 92, 95 125, 45 105 Z"
      fill="#f4d03f"
    />
    
    {/* Middle Banana */}
    <path
      d="M38 108 C65 145, 130 142, 165 82 C150 78, 100 118, 48 98 Z"
      fill="#f9e79f"
    />

    {/* Front Main Bananas */}
    <g>
      {/* Main curved banana body */}
      <path
        d="M40 98 C65 138, 138 138, 168 72 C162 70, 150 75, 142 82 C115 115, 75 118, 48 90 Z"
        fill="url(#bananaYellowGrad)"
      />
      {/* Ridge highlight */}
      <path
        d="M48 95 C75 125, 125 122, 155 77"
        stroke="#ffffff"
        strokeWidth="3"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      {/* Greenish stem crown */}
      <path
        d="M38 98 C35 95, 30 88, 28 80 C32 80, 36 84, 42 90 Z"
        fill="#27ae60"
      />
      <rect x="25" y="78" width="10" height="9" rx="3" fill="#1e8449" />
      {/* Tips */}
      <circle cx="168" cy="72" r="3.5" fill="#784212" />
      <circle cx="165" cy="82" r="3" fill="#641e16" />
      {/* Ripeness speckles */}
      <circle cx="85" cy="115" r="1.5" fill="#7d6608" opacity="0.6" />
      <circle cx="95" cy="120" r="1.2" fill="#7d6608" opacity="0.6" />
      <circle cx="120" cy="110" r="1.5" fill="#7d6608" opacity="0.6" />
      <circle cx="135" cy="98" r="1.2" fill="#7d6608" opacity="0.6" />
    </g>

    <defs>
      <linearGradient id="bananaYellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f7dc6f" />
        <stop offset="40%" stopColor="#f1c40f" />
        <stop offset="100%" stopColor="#d4ac0d" />
      </linearGradient>
    </defs>
  </svg>
);

export const MilkVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="162" rx="45" ry="8" fill="#000000" fillOpacity="0.09" />
    
    {/* Milk Pouch / Carton */}
    <g transform="translate(15, 0)">
      {/* Main Pouch body */}
      <path
        d="M60 45 C60 40, 68 35, 85 35 C102 35, 110 40, 110 45 L116 145 C116 152, 108 156, 85 156 C62 156, 54 152, 54 145 Z"
        fill="url(#milkBlueGrad)"
      />
      {/* Top sealed ridge */}
      <rect x="58" y="32" width="54" height="6" rx="2" fill="#0284c7" />
      {/* White center wave & branding */}
      <path
        d="M54 75 C70 82, 100 68, 116 75 L116 130 C95 138, 75 125, 54 132 Z"
        fill="#ffffff"
      />
      {/* Drop icon & Brand text */}
      <path
        d="M85 88 C85 88, 77 98, 77 104 C77 109, 81 112, 85 112 C89 112, 93 109, 93 104 C93 98, 85 88, 85 88 Z"
        fill="#0284c7"
      />
      {/* Text lines */}
      <rect x="73" y="117" width="24" height="4" rx="2" fill="#0369a1" />
      <rect x="77" y="123" width="16" height="2.5" rx="1" fill="#94a3b8" />
      <text x="85" y="62" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
        TONED
      </text>
      {/* Clean shine */}
      <path d="M58 50 L58 140" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.4" strokeLinecap="round" />
    </g>

    <defs>
      <linearGradient id="milkBlueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0284c7" />
        <stop offset="50%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#0369a1" />
      </linearGradient>
    </defs>
  </svg>
);

export const BreadVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="158" rx="55" ry="9" fill="#000000" fillOpacity="0.08" />
    
    {/* Bread Packaging Loaf */}
    <g>
      {/* Package bag */}
      <rect x="62" y="45" width="76" height="105" rx="14" fill="url(#breadWrapperGrad)" />
      {/* Top twist tie */}
      <path d="M92 45 L100 32 L108 45 Z" fill="#eab308" />
      <ellipse cx="100" cy="45" rx="10" ry="3" fill="#ca8a04" />
      <rect x="96" y="32" width="8" height="6" rx="2" fill="#b45309" />
      
      {/* Transparent window showing whole wheat slices */}
      <rect x="70" y="70" width="60" height="52" rx="8" fill="#78350f" fillOpacity="0.15" />
      
      {/* Bread slice illustrations */}
      <g transform="translate(73, 74)">
        <rect x="0" y="0" width="54" height="44" rx="6" fill="#d97706" />
        <rect x="3" y="3" width="48" height="38" rx="4" fill="#fde68a" />
        {/* Wheat grain specs */}
        <circle cx="15" cy="15" r="1.5" fill="#b45309" />
        <circle cx="28" cy="22" r="1.5" fill="#b45309" />
        <circle cx="38" cy="16" r="1.2" fill="#b45309" />
        <circle cx="22" cy="30" r="1.5" fill="#b45309" />
        <circle cx="34" cy="32" r="1.2" fill="#b45309" />
      </g>

      {/* Modern Whole Wheat Brand label */}
      <rect x="66" y="126" width="68" height="18" rx="4" fill="#991b1b" />
      <text x="100" y="138" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
        100% WHEAT
      </text>
      {/* Sheen */}
      <path d="M66 55 L66 140" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.4" strokeLinecap="round" />
    </g>

    <defs>
      <linearGradient id="breadWrapperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>
  </svg>
);

export const RiceVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="158" rx="55" ry="9" fill="#000000" fillOpacity="0.08" />
    
    {/* Basmati Rice 5kg Sack */}
    <g>
      {/* Sack Body */}
      <path
        d="M62 48 C62 44, 75 42, 100 42 C125 42, 138 44, 138 48 L142 144 C142 152, 126 156, 100 156 C74 156, 58 152, 58 144 Z"
        fill="url(#riceBagGrad)"
      />
      {/* Stitching top */}
      <line x1="64" y1="46" x2="136" y2="46" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="3 3" />
      {/* Gold Arch Banner */}
      <path
        d="M68 62 C78 54, 122 54, 132 62 L132 105 C122 98, 78 98, 68 105 Z"
        fill="#b45309"
      />
      {/* India Gate / Monument icon */}
      <path
        d="M93 72 L107 72 L107 88 L103 88 L103 80 C103 77, 97 77, 97 80 L97 88 L93 88 Z"
        fill="#fef08a"
      />
      <rect x="91" y="70" width="18" height="3" fill="#fef08a" />
      {/* Text */}
      <text x="100" y="122" textAnchor="middle" fill="#78350f" fontSize="9" fontWeight="800" fontFamily="sans-serif">
        BASMATI RICE
      </text>
      <text x="100" y="135" textAnchor="middle" fill="#059669" fontSize="8" fontWeight="bold" fontFamily="sans-serif">
        PREMIUM 5 KG
      </text>
      {/* Gold trim */}
      <path d="M60 144 C80 150, 120 150, 140 144" stroke="#d97706" strokeWidth="3" fill="none" />
    </g>

    <defs>
      <linearGradient id="riceBagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef3c7" />
        <stop offset="60%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#fef08a" />
      </linearGradient>
    </defs>
  </svg>
);

export const EggsVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="158" rx="65" ry="10" fill="#000000" fillOpacity="0.08" />
    
    {/* Egg Carton Base */}
    <path
      d="M48 115 L56 148 C57 152, 65 154, 75 154 L125 154 C135 154, 143 152, 144 148 L152 115 Z"
      fill="#d4b996"
    />
    <path
      d="M45 115 C45 112, 50 110, 60 110 L140 110 C150 110, 155 112, 155 115 L152 122 L48 122 Z"
      fill="#b89770"
    />

    {/* Row of pristine farm eggs */}
    {/* Back row eggs */}
    <ellipse cx="72" cy="98" rx="14" ry="19" fill="#f8fafc" />
    <ellipse cx="90" cy="95" rx="14" ry="19" fill="#f1f5f9" />
    <ellipse cx="110" cy="95" rx="14" ry="19" fill="#f8fafc" />
    <ellipse cx="128" cy="98" rx="14" ry="19" fill="#f1f5f9" />

    {/* Front row eggs with soft gloss */}
    <g transform="translate(0, 8)">
      <ellipse cx="65" cy="112" rx="15" ry="20" fill="url(#eggGrad1)" />
      <ellipse cx="60" cy="104" rx="4" ry="8" transform="rotate(-15 60 104)" fill="#ffffff" fillOpacity="0.7" />

      <ellipse cx="88" cy="110" rx="15" ry="20" fill="url(#eggGrad2)" />
      <ellipse cx="83" cy="102" rx="4" ry="8" transform="rotate(-15 83 102)" fill="#ffffff" fillOpacity="0.7" />

      <ellipse cx="112" cy="110" rx="15" ry="20" fill="url(#eggGrad1)" />
      <ellipse cx="107" cy="102" rx="4" ry="8" transform="rotate(-15 107 102)" fill="#ffffff" fillOpacity="0.7" />

      <ellipse cx="135" cy="112" rx="15" ry="20" fill="url(#eggGrad2)" />
      <ellipse cx="130" cy="104" rx="4" ry="8" transform="rotate(-15 130 104)" fill="#ffffff" fillOpacity="0.7" />
    </g>

    {/* Farm Fresh Stamp */}
    <rect x="82" y="132" width="36" height="12" rx="3" fill="#15803d" />
    <text x="100" y="141" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold">
      12 PACK
    </text>

    <defs>
      <linearGradient id="eggGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="70%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <linearGradient id="eggGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef3c7" />
        <stop offset="70%" stopColor="#fde68a" />
        <stop offset="100%" stopColor="#fcd34d" />
      </linearGradient>
    </defs>
  </svg>
);

export const AppleVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="155" rx="55" ry="9" fill="#000000" fillOpacity="0.08" />
    <g>
      <circle cx="85" cy="98" r="38" fill="url(#appleRedGrad)" />
      <circle cx="115" cy="98" r="38" fill="url(#appleRedGrad)" />
      {/* Stem & Leaf */}
      <path d="M100 64 C100 48, 106 38, 114 34" stroke="#5c3d2e" strokeWidth="4" strokeLinecap="round" />
      <path d="M104 46 C116 40, 128 46, 126 54 C116 56, 108 50, 104 46 Z" fill="#22c55e" />
      {/* Highlight */}
      <ellipse cx="78" cy="82" rx="14" ry="8" transform="rotate(-30 78 82)" fill="#ffffff" fillOpacity="0.35" />
    </g>
    <defs>
      <radialGradient id="appleRedGrad" cx="30%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ef4444" />
        <stop offset="70%" stopColor="#b91c1c" />
        <stop offset="100%" stopColor="#7f1d1d" />
      </radialGradient>
    </defs>
  </svg>
);

export const CarrotVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="155" rx="60" ry="8" fill="#000000" fillOpacity="0.08" />
    <g transform="rotate(-32 100 90)">
      {/* Carrot body */}
      <path d="M85 45 C115 45, 110 55, 102 145 C100 150, 96 150, 94 145 C86 75, 75 55, 85 45 Z" fill="url(#carrotGrad)" />
      {/* Ridges */}
      <line x1="88" y1="65" x2="105" y2="67" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
      <line x1="90" y1="90" x2="103" y2="92" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="115" x2="100" y2="116" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
      {/* Green Tops */}
      <path d="M96 45 C85 25, 75 15, 65 10 C75 25, 88 35, 95 44" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      <path d="M98 45 C98 22, 102 12, 105 8 C103 22, 100 35, 98 44" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
      <path d="M100 45 C112 25, 122 18, 130 14 C118 25, 108 35, 101 44" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" />
    </g>
    <defs>
      <linearGradient id="carrotGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f97316" />
        <stop offset="60%" stopColor="#ea580c" />
        <stop offset="100%" stopColor="#c2410c" />
      </linearGradient>
    </defs>
  </svg>
);

export const OnionVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="155" rx="55" ry="9" fill="#000000" fillOpacity="0.08" />
    <g>
      {/* Main Onion Bulb */}
      <path
        d="M62 105 C62 135, 80 150, 100 150 C120 150, 138 135, 138 105 C138 75, 106 50, 100 44 C94 50, 62 75, 62 105 Z"
        fill="url(#onionGrad)"
      />
      {/* Dried root tuft at bottom */}
      <path d="M96 150 L94 158 M100 150 L100 160 M104 150 L106 157" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      {/* Sprout tip at top */}
      <path d="M100 44 C99 35, 96 28, 92 24" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      {/* Characteristic onion contour curves */}
      <path d="M80 65 C72 85, 72 125, 84 145" stroke="#be185d" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
      <path d="M120 65 C128 85, 128 125, 116 145" stroke="#be185d" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
      <ellipse cx="88" cy="85" rx="10" ry="5" transform="rotate(-30 88 85)" fill="#ffffff" fillOpacity="0.25" />
    </g>
    <defs>
      <radialGradient id="onionGrad" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#f472b6" />
        <stop offset="50%" stopColor="#db2777" />
        <stop offset="100%" stopColor="#831843" />
      </radialGradient>
    </defs>
  </svg>
);

export const PotatoVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="155" rx="55" ry="9" fill="#000000" fillOpacity="0.08" />
    <g>
      <ellipse cx="98" cy="102" rx="46" ry="34" transform="rotate(-8 98 102)" fill="url(#potatoGrad)" />
      {/* Potato eyes / dimples */}
      <path d="M78 88 C82 89, 84 91, 82 92" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      <path d="M110 85 C114 86, 115 88, 113 89" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      <path d="M125 110 C129 111, 130 113, 128 114" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      <path d="M85 118 C88 119, 89 121, 87 122" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="85" cy="85" rx="12" ry="6" fill="#ffffff" fillOpacity="0.2" />
    </g>
    <defs>
      <radialGradient id="potatoGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#eab308" />
        <stop offset="60%" stopColor="#ca8a04" />
        <stop offset="100%" stopColor="#854d0e" />
      </radialGradient>
    </defs>
  </svg>
);

export const JuiceVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="158" rx="45" ry="8" fill="#000000" fillOpacity="0.08" />
    <g>
      <rect x="75" y="55" width="50" height="95" rx="10" fill="url(#juiceGrad)" />
      {/* Bottle neck & cap */}
      <rect x="88" y="38" width="24" height="18" rx="4" fill="#fb923c" />
      <rect x="85" y="32" width="30" height="8" rx="3" fill="#15803d" />
      {/* Label */}
      <rect x="75" y="80" width="50" height="42" fill="#ffffff" />
      <circle cx="100" cy="98" r="12" fill="#ea580c" />
      <path d="M100 90 L103 98 L100 104" stroke="#ffffff" strokeWidth="2" />
      <text x="100" y="118" textAnchor="middle" fill="#15803d" fontSize="7" fontWeight="bold">100% JUICE</text>
      {/* Glass shine */}
      <path d="M80 62 L80 142" stroke="#ffffff" strokeWidth="3" strokeOpacity="0.4" strokeLinecap="round" />
    </g>
    <defs>
      <linearGradient id="juiceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fdba74" />
        <stop offset="50%" stopColor="#f97316" />
        <stop offset="100%" stopColor="#c2410c" />
      </linearGradient>
    </defs>
  </svg>
);

export const DetergentVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="158" rx="45" ry="8" fill="#000000" fillOpacity="0.08" />
    <g>
      {/* Bottle Body with handle */}
      <path
        d="M70 65 C70 55, 80 50, 95 48 L105 48 C120 50, 130 55, 130 65 L132 145 C132 152, 122 156, 100 156 C78 156, 68 152, 68 145 Z"
        fill="url(#detGrad)"
      />
      {/* Handle cutout */}
      <path d="M112 70 C118 70, 122 75, 122 85 L122 105 C122 115, 118 120, 112 120 Z" fill="#ffffff" />
      {/* Cap */}
      <rect x="75" y="32" width="26" height="18" rx="4" fill="#0284c7" />
      {/* Label */}
      <rect x="74" y="85" width="34" height="45" rx="4" fill="#38bdf8" />
      <text x="91" y="108" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">CLEAN</text>
    </g>
    <defs>
      <linearGradient id="detGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563eb" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
  </svg>
);

export const CroissantVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 200 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="155" rx="55" ry="9" fill="#000000" fillOpacity="0.08" />
    <g>
      <path
        d="M45 115 C52 75, 148 75, 155 115 C140 135, 115 142, 100 142 C85 142, 60 135, 45 115 Z"
        fill="url(#croissantGrad)"
      />
      {/* Crust segments */}
      <path d="M75 88 C82 120, 85 135, 82 140" stroke="#78350f" strokeWidth="2.5" strokeOpacity="0.4" fill="none" />
      <path d="M100 84 C100 120, 100 138, 100 142" stroke="#78350f" strokeWidth="2.5" strokeOpacity="0.4" fill="none" />
      <path d="M125 88 C118 120, 115 135, 118 140" stroke="#78350f" strokeWidth="2.5" strokeOpacity="0.4" fill="none" />
      <ellipse cx="100" cy="95" rx="20" ry="8" fill="#ffffff" fillOpacity="0.25" />
    </g>
    <defs>
      <linearGradient id="croissantGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="60%" stopColor="#d97706" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
    </defs>
  </svg>
);

// Delivery partner scooter illustration for sidebar
export const DeliveryScooterVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 220 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ground shadow */}
    <ellipse cx="110" cy="138" rx="80" ry="8" fill="#000000" fillOpacity="0.1" />

    {/* Wheels */}
    <g>
      <circle cx="58" cy="116" r="22" fill="#1e293b" />
      <circle cx="58" cy="116" r="14" fill="#e2e8f0" />
      <circle cx="58" cy="116" r="6" fill="#0f172a" />

      <circle cx="162" cy="116" r="22" fill="#1e293b" />
      <circle cx="162" cy="116" r="14" fill="#e2e8f0" />
      <circle cx="162" cy="116" r="6" fill="#0f172a" />
    </g>

    {/* Scooter Body - Green */}
    <path d="M72 116 L148 116 L144 88 L108 92 L88 75 L72 100 Z" fill="#15803d" />
    <path d="M144 88 L160 55 L168 56 L154 94 Z" fill="#166534" />
    {/* Handlebar */}
    <rect x="156" y="52" width="18" height="5" rx="2" fill="#334155" />
    {/* Headlight */}
    <path d="M168 62 L180 62 L176 72 L166 70 Z" fill="#facc15" />

    {/* Big Parchuno delivery box on rear */}
    <rect x="52" y="54" width="46" height="42" rx="6" fill="#16a34a" />
    <rect x="56" y="58" width="38" height="34" rx="4" fill="#22c55e" />
    <path d="M75 66 C70 66, 68 70, 72 76 C76 82, 82 82, 82 76 C82 70, 78 66, 75 66 Z" fill="#ffffff" />

    {/* Rider */}
    {/* Body jacket */}
    <path d="M110 65 C105 55, 115 48, 126 50 L136 78 L115 80 Z" fill="#14532d" />
    {/* Head with helmet */}
    <circle cx="124" cy="38" r="14" fill="#15803d" />
    <path d="M120 34 L136 34 L134 42 L120 40 Z" fill="#0f172a" />
    {/* Hands on handlebar */}
    <path d="M126 60 L158 56" stroke="#14532d" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Large Hero Banner Crate & Fresh Groceries Visual
export const HeroGroceriesBannerVisual: React.FC<VisualProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 600 400" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Soft ambient floor shadow */}
    <ellipse cx="300" cy="360" rx="260" ry="25" fill="#000000" fillOpacity="0.08" />

    {/* Kraft Paper Bag on Right with "Parchuno" Branding */}
    <g transform="translate(360, 110)">
      {/* Shadow */}
      <ellipse cx="90" cy="240" rx="80" ry="14" fill="#000000" fillOpacity="0.12" />
      {/* Bag Body */}
      <path
        d="M20 60 L160 52 L172 235 C172 242, 164 246, 150 246 L30 246 C16 246, 10 242, 10 235 Z"
        fill="url(#kraftBagGrad)"
      />
      {/* Bag side fold */}
      <path d="M20 60 L45 70 L38 245 L10 235 Z" fill="#b48356" fillOpacity="0.6" />
      {/* Top jagged crinkle */}
      <path
        d="M20 60 L35 56 L50 62 L65 55 L80 61 L95 56 L110 62 L125 57 L140 61 L160 52"
        stroke="#8c5828"
        strokeWidth="2"
      />
      {/* Parchuno Sprout Logo on bag */}
      <g transform="translate(68, 120)">
        <circle cx="22" cy="18" r="16" fill="#15803d" fillOpacity="0.15" />
        <path d="M22 8 C14 8, 10 16, 16 24 C22 30, 30 28, 30 20 C30 12, 26 8, 22 8 Z" fill="#166534" />
        <path d="M16 24 C12 28, 10 34, 18 34 C24 34, 26 28, 24 24 Z" fill="#22c55e" />
        <text x="22" y="52" textAnchor="middle" fill="#14532d" fontSize="16" fontWeight="bold" fontFamily="sans-serif">
          Parchuno
        </text>
      </g>
      {/* Baguette / Celery sticking out of bag */}
      <rect x="45" y="-15" width="22" height="90" rx="10" transform="rotate(-15 45 -15)" fill="#d97706" />
      <path d="M90 20 C95 -10, 115 -20, 130 -30 C125 5, 115 25, 105 45 Z" fill="#16a34a" />
      <path d="M110 30 C125 0, 140 -10, 155 -15 C145 15, 130 35, 120 50 Z" fill="#22c55e" />
    </g>

    {/* Rustic Wooden Crate on Left */}
    <g transform="translate(70, 150)">
      {/* Crate Base Slat */}
      <rect x="0" y="145" width="310" height="42" rx="4" fill="#a16207" />
      <rect x="4" y="148" width="302" height="36" rx="3" fill="#ca8a04" />
      {/* Middle Slat */}
      <rect x="0" y="95" width="310" height="42" rx="4" fill="#a16207" />
      <rect x="4" y="98" width="302" height="36" rx="3" fill="#d97706" />
      {/* Wood grain details */}
      <line x1="20" y1="116" x2="280" y2="116" stroke="#92400e" strokeWidth="2" strokeDasharray="30 10 50 15" />
      <line x1="15" y1="166" x2="290" y2="166" stroke="#92400e" strokeWidth="2" strokeDasharray="40 15 60 20" />
      {/* Corner corner-posts */}
      <rect x="10" y="85" width="16" height="110" rx="2" fill="#78350f" />
      <rect x="284" y="85" width="16" height="110" rx="2" fill="#78350f" />
      {/* Screws */}
      <circle cx="18" cy="105" r="3" fill="#451a03" />
      <circle cx="18" cy="165" r="3" fill="#451a03" />
      <circle cx="292" cy="105" r="3" fill="#451a03" />
      <circle cx="292" cy="165" r="3" fill="#451a03" />

      {/* Overflowing Fresh Veggies inside Crate */}
      {/* Crisp Broccoli & Lettuce */}
      <g transform="translate(18, 10)">
        <circle cx="50" cy="50" r="32" fill="#15803d" />
        <circle cx="35" cy="40" r="24" fill="#16a34a" />
        <circle cx="68" cy="42" r="26" fill="#22c55e" />
        <circle cx="52" cy="25" r="22" fill="#4ade80" />
      </g>

      {/* Yellow Bell Pepper */}
      <g transform="translate(90, 25)">
        <path d="M20 25 C10 35, 12 75, 30 80 C40 82, 50 78, 55 65 C60 78, 70 82, 80 78 C98 72, 95 32, 82 25 Z" fill="#eab308" />
        <path d="M48 20 C50 10, 54 5, 58 0" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
      </g>

      {/* Ripe Farm Red Tomatoes cluster */}
      <g transform="translate(155, 35)">
        <circle cx="45" cy="45" r="35" fill="url(#crateTomatoGrad)" />
        <path d="M45 12 L38 2 L45 10 L54 0 L49 12 Z" fill="#166534" />
        <ellipse cx="32" cy="30" rx="14" ry="7" transform="rotate(-25 32 30)" fill="#ffffff" fillOpacity="0.4" />

        <circle cx="85" cy="48" r="32" fill="url(#crateTomatoGrad2)" />
        <ellipse cx="75" cy="35" rx="12" ry="6" transform="rotate(-25 75 35)" fill="#ffffff" fillOpacity="0.4" />
      </g>

      {/* Shiny Green Avocado / Lime */}
      <g transform="translate(230, 55)">
        <ellipse cx="40" cy="40" rx="28" ry="36" transform="rotate(-20 40 40)" fill="#14532d" />
        <ellipse cx="32" cy="32" rx="10" ry="16" transform="rotate(-20 32 32)" fill="#22c55e" fillOpacity="0.3" />
      </g>

      {/* Fresh Orange Carrots spilling over front edge */}
      <g transform="translate(50, 110)">
        <path d="M15 10 C35 30, 75 75, 85 95 C82 98, 76 96, 68 85 C50 62, 10 25, 5 15 Z" fill="#ea580c" />
        <path d="M4 12 C-5 5, -15 2, -22 0" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>

    <defs>
      <linearGradient id="kraftBagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#d4a373" />
        <stop offset="60%" stopColor="#c5915c" />
        <stop offset="100%" stopColor="#a7703e" />
      </linearGradient>
      <radialGradient id="crateTomatoGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ff4d4d" />
        <stop offset="60%" stopColor="#dc2626" />
        <stop offset="100%" stopColor="#991b1b" />
      </radialGradient>
      <radialGradient id="crateTomatoGrad2" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#f87171" />
        <stop offset="60%" stopColor="#ef4444" />
        <stop offset="100%" stopColor="#b91c1c" />
      </radialGradient>
    </defs>
  </svg>
);

// Helper router to render product visual
export const ProductVisualRenderer: React.FC<{ type?: string; className?: string }> = ({ type = 'tomato', className = 'w-24 h-24' }) => {
  switch (type) {
    case 'tomato':
      return <TomatoVisual className={className} />;
    case 'banana':
      return <BananaVisual className={className} />;
    case 'milk':
      return <MilkVisual className={className} />;
    case 'bread':
      return <BreadVisual className={className} />;
    case 'rice':
      return <RiceVisual className={className} />;
    case 'eggs':
      return <EggsVisual className={className} />;
    case 'apple':
      return <AppleVisual className={className} />;
    case 'carrot':
      return <CarrotVisual className={className} />;
    case 'onion':
      return <OnionVisual className={className} />;
    case 'potato':
      return <PotatoVisual className={className} />;
    case 'juice':
      return <JuiceVisual className={className} />;
    case 'detergent':
      return <DetergentVisual className={className} />;
    case 'croissant':
      return <CroissantVisual className={className} />;
    default:
      return <TomatoVisual className={className} />;
  }
};