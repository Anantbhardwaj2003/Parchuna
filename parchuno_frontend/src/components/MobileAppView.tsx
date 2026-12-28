// import React, { useState, useEffect, useMemo } from 'react';
// import {
//   ChevronDown,
//   Heart,
//   Plus,
//   Minus,
//   ArrowRight,
//   ShoppingBag,
//   Home,
//   Grid,
//   Package,
//   ShoppingCart,
//   User,
//   Clock,
//   Zap
// } from 'lucide-react';
// import { API_BASE_URL } from '../config/api';
// import type { Product, CartItem, Address } from '../types/grocery';
// import { MobileViewBanner } from './mobileview/MobileViewBanner';
// import { ExploreCategories } from './mobileview/ExploreCategories';
// import { OpenCategoriesDeals } from './mobileview/OpenCategoriesDeals';
// import { SearchBarMobileView } from './mobileview/SearchBarMobileView';
// import { CategoryView } from './mobileview/CategoryView';
// import { InstantSearchResults } from './mobileview/InstantSearchResults';
// import { ProductDetailDescription } from './mobileview/ProductDetailDescription';
// import { PRODUCTS } from '../data/mockData';
// import { OnboardingMobileView } from './mobileview/OnboardingMobileView';
// import { ProfileHeaderIcon } from './mobileview/ProfileHeaderIcon';
// import { PersonalInfo } from './mobileview/PersonalInfo';
// import { RefinedBillCart } from './mobileview/RefinedBillCart';
// import { LiveOrderTracking } from './mobileview/LiveOrderTracking';

// interface MobileAppViewProps {
//   cartItems: CartItem[];
//   isAuthenticated: boolean;
//   savedProductIds: string[];
//   selectedAddress: Address;
//   onAddToCart: (product: Product, quantity?: number) => void;
//   onUpdateQuantity: (productId: string, quantity: number) => void;
//   onToggleSave: (productId: string) => void;
//   onOpenAddressModal: () => void;
//   onCheckout: (paymentMethod: string) => Promise<void>;
//   onGlobalLogout: () => void;
// }

// type MobileScreen =
//   | 'onboarding'
//   | 'home'
//   | 'categories'
//   | 'product_detail'
//   | 'cart'
//   | 'track_order'
//   | 'account'
//   | 'search_results';

// export const MobileAppView: React.FC<MobileAppViewProps> = ({
//   cartItems,
//   isAuthenticated,
//   savedProductIds,
//   selectedAddress,
//   onAddToCart,
//   onUpdateQuantity,
//   onToggleSave,
//   onOpenAddressModal,
//   onCheckout,
//   onGlobalLogout
// }) => {
//   // Navigation & Screen States
//   const [currentScreen, setCurrentScreen] = useState<MobileScreen>('onboarding');
//   const [activeBottomTab, setActiveBottomTab] = useState<'home' | 'categories' | 'cart' | 'orders' | 'account'>('home');

//   useEffect(() => {
//     let active = true;
//     fetch(`${API_BASE_URL}/api/users/me`, { credentials: 'include' })
//       .then((response) => {
//         if (active && response.ok) setCurrentScreen('home');
//       })
//       .catch(() => undefined);
//     return () => { active = false; };
//   }, []);
  
//   // Category Selection
//   const [selectedMobileCategory, setSelectedMobileCategory] = useState<string>('fruits-veg');
//   const [selectedSubFilter, setSelectedSubFilter] = useState<string>('all');
  
//   // Search State
//   const [mobileSearchQuery, setMobileSearchQuery] = useState<string>('');
  
//   // Dynamic Animated Search Placeholder (Zepto/Blinkit style)
//   const searchSuggestions = [
//     'fresh tomatoes & potatoes',
//     'milk, bread & butter',
//     'chips, cold drinks & snacks',
//     'atta, basmati rice & dal',
//     'farm fresh fruits',
//     'ice creams & frozen peas'
//   ];
//   const [suggestionIndex, setSuggestionIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSuggestionIndex((prev) => (prev + 1) % searchSuggestions.length);
//     }, 2800);
//     return () => clearInterval(timer);
//   }, [searchSuggestions.length]);

//   // Product Detail State
//   const [activeMobileProduct, setActiveMobileProduct] = useState<Product | null>(PRODUCTS[0]);
//   const [detailQuantity, setDetailQuantity] = useState<number>(1);

//   // Cart Tip & Addon State
//   const [selectedTip, setSelectedTip] = useState<number>(20);

//   // Derived Calculations
//   const cartTotal = useMemo(
//     () => cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
//     [cartItems]
//   );
//   const cartOriginalTotal = useMemo(
//     () => cartItems.reduce((acc, item) => acc + (item.product.originalPrice || item.product.price * 1.25) * item.quantity, 0),
//     [cartItems]
//   );
//   const totalSavings = Math.max(0, Math.round(cartOriginalTotal - cartTotal));
//   const cartCount = useMemo(
//     () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
//     [cartItems]
//   );

//   // Filtered Products for Search
//   const searchResults = useMemo(() => {
//     if (!mobileSearchQuery.trim()) return [];
//     const query = mobileSearchQuery.toLowerCase();
//     return PRODUCTS.filter(
//       (p) =>
//         p.name.toLowerCase().includes(query) ||
//         p.category.toLowerCase().includes(query) ||
//         p.description?.toLowerCase().includes(query)
//     );
//   }, [mobileSearchQuery]);

//   // Filtered Products for 2-Pane Categories Screen
//   const categoryProducts = useMemo(() => {
//     return PRODUCTS.filter((p) => {
//       if (selectedMobileCategory === 'all') return true;
//       if (selectedMobileCategory === 'fruits-veg') {
//         if (selectedSubFilter === 'fruits') return p.name.includes('Apple') || p.name.includes('Banana');
//         if (selectedSubFilter === 'vegetables') return !p.name.includes('Apple') && !p.name.includes('Banana');
//         return p.category === 'fruits-veg';
//       }
//       return p.category === selectedMobileCategory;
//     });
//   }, [selectedMobileCategory, selectedSubFilter]);

//   // Featured Shelves
//   const flashDeals = PRODUCTS.filter((p) => p.originalPrice && p.originalPrice > p.price);
//   const farmProduce = PRODUCTS.filter((p) => p.category === 'fruits-veg');
//   const dairyBakery = PRODUCTS.filter((p) => p.category === 'dairy-eggs' || p.category === 'bakery');

//   // Navigation Helpers
//   const handleOpenCategory = (categoryId: string) => {
//     setSelectedMobileCategory(categoryId);
//     setSelectedSubFilter('all');
//     setActiveBottomTab('categories');
//     setCurrentScreen('categories');
//   };

//   const handleViewProduct = (product: Product) => {
//     setActiveMobileProduct(product);
//     setDetailQuantity(1);
//     setCurrentScreen('product_detail');
//   };

//   // Reusable Zepto/Blinkit ADD Button Component
//   const renderAddButton = (product: Product) => {
//     const itemInCart = cartItems.find((i) => i.product.id === product.id);

//     if (itemInCart) {
//       return (
//         <div className="flex items-center justify-between bg-[#0b5c38] text-white rounded-lg px-1.5 py-1 text-xs font-bold shadow-sm w-20 h-7 select-none animate-in fade-in zoom-in duration-150">
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               onUpdateQuantity(product.id, itemInCart.quantity - 1);
//             }}
//             className="w-5 h-5 flex items-center justify-center rounded hover:bg-emerald-800 active:scale-90 transition-transform"
//             aria-label="Decrease quantity"
//           >
//             <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
//           </button>
//           <span className="font-extrabold text-xs font-mono">{itemInCart.quantity}</span>
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               onUpdateQuantity(product.id, itemInCart.quantity + 1);
//             }}
//             className="w-5 h-5 flex items-center justify-center rounded hover:bg-emerald-800 active:scale-90 transition-transform"
//             aria-label="Increase quantity"
//           >
//             <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
//           </button>
//         </div>
//       );
//     }

//     return (
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           onAddToCart(product);
//         }}
//         className="w-20 h-7 rounded-lg bg-white border border-[#0b5c38] text-[#0b5c38] hover:bg-[#0b5c38] hover:text-white font-black text-[11px] uppercase tracking-wider flex items-center justify-center shadow-xs active:scale-95 transition-all select-none group"
//       >
//         <span className="group-hover:tracking-widest transition-all">ADD</span>
//         <Plus className="w-3 h-3 ml-0.5 stroke-3" />
//       </button>
//     );
//   };

//   // Reusable Zepto/Blinkit Product Card Component
//   const renderProductCard = (product: Product, isCompact = false) => {
//     const isSaved = savedProductIds.includes(product.id);
//     const originalPrice = product.originalPrice || Math.round(product.price * 1.25);
//     const discount = originalPrice > product.price ? Math.round(((originalPrice - product.price) / originalPrice) * 100) : 0;

//     return (
//       <div
//         key={product.id}
//         onClick={() => handleViewProduct(product)}
//         className={`bg-white rounded-2xl border border-slate-100 p-2.5 flex flex-col justify-between cursor-pointer hover:border-emerald-200 transition-all shadow-xs relative group ${
//           isCompact ? 'w-36 shrink-0' : 'w-full'
//         }`}
//       >
//         {/* Top Floating Badge & Heart */}
//         <div className="flex items-center justify-between w-full mb-1">
//           {discount > 0 ? (
//             <span className="bg-[#128a55] text-white text-[9px] font-black px-1.5 py-0.5 rounded-md tracking-tight uppercase">
//               {discount}% OFF
//             </span>
//           ) : (
//             <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-slate-400">
//               <Zap className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
//               <span>10 MINS</span>
//             </span>
//           )}

//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               onToggleSave(product.id);
//             }}
//             className="p-1 rounded-full text-slate-300 hover:text-rose-500 active:scale-90 transition-transform"
//             aria-label="Save to wishlist"
//           >
//             <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
//           </button>
//         </div>

//         {/* Product Image with Soft Canvas */}
//         <div className="w-full h-24 rounded-xl bg-slate-50/80 flex items-center justify-center p-1.5 relative overflow-hidden group-hover:scale-102 transition-transform">
//           <img
//             src={product.imageUrl}
//             alt={product.name}
//             className="w-full h-full object-contain filter drop-shadow-xs"
//             loading="lazy"
//           />
//           {/* Quick ETA Badge */}
//           <div className="absolute bottom-1 left-1 bg-white/95 backdrop-blur-xs px-1.5 py-0.5 rounded text-[8px] font-extrabold text-slate-700 shadow-2xs flex items-center gap-0.5">
//             <Clock className="w-2.5 h-2.5 text-emerald-700" />
//             <span>12 MINS</span>
//           </div>
//         </div>

//         {/* Product Meta */}
//         <div className="mt-2 flex-1 flex flex-col justify-between">
//           <div>
//             <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-tight group-hover:text-emerald-800 transition-colors">
//               {product.name}
//             </h4>
//             <p className="text-[10px] text-slate-400 font-medium mt-0.5">{product.weight}</p>
//           </div>

//           {/* Pricing & Add Stepper */}
//           <div className="mt-2 pt-1 flex items-center justify-between border-t border-slate-50">
//             <div className="flex flex-col">
//               <span className="text-xs font-black text-slate-900 font-mono tracking-tight">
//                 ₹{product.price}
//               </span>
//               {originalPrice > product.price && (
//                 <span className="text-[9px] text-slate-400 line-through font-mono">
//                   ₹{originalPrice}
//                 </span>
//               )}
//             </div>

//             {renderAddButton(product)}
//           </div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="w-full min-h-screen bg-slate-50 flex flex-col relative max-w-md mx-auto shadow-2xl overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
//       {/* ========================================================================= */}
//       {/* SCREEN 1: ONBOARDING / WELCOME SCREEN */}
//       {/* ========================================================================= */}
//       {currentScreen === 'onboarding' && (
//         <OnboardingMobileView
//           onStartShopping={() => {
//             setCurrentScreen('home');
//           }}
//         />
//       )}

//       {/* ========================================================================= */}
//       {/* SCREEN 2: BLINKIT / ZEPTO SIGNATURE MOBILE HOME SCREEN */}
//       {/* ========================================================================= */}
//       {currentScreen === 'home' && (
//         <div className="flex-1 flex flex-col overflow-hidden bg-slate-100/60">
//           {/* THE FAMOUS ZEPTO/BLINKIT TOP APP BAR */}
//           <div className="bg-white px-4 pt-3 pb-2.5 border-b border-slate-100 shadow-2xs space-y-2.5 shrink-0 z-30">
//             {/* Row 1: Brand Logo & Name + ETA + Address + Account Avatar */}
//             <div className="flex items-center justify-between gap-2">
//               {/* Brand Logo & Name */}
//               <div className="flex items-center gap-2 shrink-0">
//                 <img
//                   src="/logo.png"
//                   alt="Parchuna"
//                   className="w-8 h-8 rounded-lg bg-white border border-slate-100 object-contain shadow-xs"
//                 />
//                 <div>
//                   <div className="flex items-center gap-1.5">
//                     <span className="text-base font-black tracking-tight text-emerald-950 font-['Outfit'] leading-none">
//                       Parchuna
//                     </span>
//                     {/* 10 MINS High Contrast Pill */}
//                     <div className="bg-linear-to-r from-amber-400 to-yellow-400 text-slate-950 px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow-2xs">
//                       <Zap className="w-2.5 h-2.5 fill-slate-950 text-slate-950" />
//                       <span className="text-[9px] font-black tracking-tight leading-none">20m</span>
//                     </div>
//                   </div>
//                   {/* Location trigger */}
//                   <button
//                     onClick={onOpenAddressModal}
//                     className="flex items-center gap-1 text-left group max-w-42.5"
//                   >
//                     <span className="text-[10px] font-bold text-slate-700 truncate">
//                       {selectedAddress.label || 'Home'} - {selectedAddress.locality}
//                     </span>
//                     <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-emerald-700 shrink-0" />
//                   </button>
//                 </div>
//               </div>

//               {/* Right Profile / Tour Button */}
//               <ProfileHeaderIcon onOpenProfile={() => setCurrentScreen('account')} />
//             </div>

//             <SearchBarMobileView 
//               setCurrentScreen={setCurrentScreen}
//               searchSuggestions={searchSuggestions}
//               suggestionIndex={suggestionIndex}
//               handleOpenCategory={handleOpenCategory}
//             />
//           </div>

//           {/* MAIN SCROLLABLE HOME CONTENT */}
//           <div className={`flex-1 overflow-y-auto space-y-4 p-3.5 scrollbar-none ${cartCount > 0 ? 'pb-20' : 'pb-4'}`}>
//             {/* PROMOTIONAL BANNER CAROUSEL (Zepto/Blinkit style) */}
//             <MobileViewBanner />

//             {/* SHOP BY CATEGORY (Iconic 8-Grid Tiles matching Zepto/Blinkit) */}
//             <ExploreCategories onCategorySelect={handleOpenCategory} />

//             <OpenCategoriesDeals 
//               handleOpenCategory={handleOpenCategory}
//               flashDeals={flashDeals}
//               farmProduce={farmProduce}
//               dairyBakery={dairyBakery}
//               renderProductCard={renderProductCard}
//             />
//           </div>
//         </div>
//       )}

//       {/* ========================================================================= */}
//       {/* SCREEN 3: THE LEGENDARY TWO-PANE CATEGORY VIEW (Blinkit & Zepto hallmark) */}
//       {/* ========================================================================= */}
//       {currentScreen === 'categories' && (
//         <CategoryView 
//           setActiveBottomTab={setActiveBottomTab}
//           setCurrentScreen={setCurrentScreen}
//           selectedMobileCategory={selectedMobileCategory}
//           setSelectedMobileCategory={setSelectedMobileCategory}
//           selectedSubFilter={selectedSubFilter}
//           setSelectedSubFilter={setSelectedSubFilter}
//           categoryProducts={categoryProducts}
//           renderProductCard={renderProductCard}
//         />
//       )}

//       {/* ========================================================================= */}
//       {/* SCREEN 4: INSTANT SEARCH RESULTS SCREEN */}
//       {/* ========================================================================= */}
//       {currentScreen === 'search_results' && (
//         <InstantSearchResults
//           mobileSearchQuery={mobileSearchQuery}
//           setMobileSearchQuery={setMobileSearchQuery}
//           setCurrentScreen={setCurrentScreen}
//           searchResults={searchResults}
//           renderProductCard={renderProductCard}
//         />
//       )}

//       {/* ========================================================================= */}
//       {/* SCREEN 5: REFINED PRODUCT DETAIL SCREEN */}
//       {/* ========================================================================= */}
//       {currentScreen === 'product_detail' && activeMobileProduct && (
//         <ProductDetailDescription
//           setCurrentScreen={setCurrentScreen}
//           activeMobileProduct={activeMobileProduct}
//           onToggleSave={onToggleSave}
//           savedProductIds={savedProductIds}
//           detailQuantity={detailQuantity}
//           setDetailQuantity={setDetailQuantity}
//           onAddToCart={onAddToCart}
//         />
//       )}

//       {/* ========================================================================= */}
//       {/* SCREEN 6: REFINED CART & BILL SCREEN (Blinkit / Zepto Style) */}
//       {/* ========================================================================= */}
//       {currentScreen === 'cart' && (
//         <RefinedBillCart
//           setCurrentScreen={setCurrentScreen}
//           cartCount={cartCount}
//           cartItems={cartItems}
//           selectedAddress={selectedAddress}
//           onOpenAddressModal={onOpenAddressModal}
//           onUpdateQuantity={onUpdateQuantity}
//           selectedTip={selectedTip}
//           setSelectedTip={setSelectedTip}
//           cartTotal={cartTotal}
//           totalSavings={totalSavings}
//           onCheckout={onCheckout}
//           isAuthenticated={isAuthenticated}
//         />
//       )}

//       {/* ========================================================================= */}
//       {/* SCREEN 7: LIVE ORDER TRACKING SCREEN (Blinkit / Zepto Style) */}
//       {/* ========================================================================= */}
//       {currentScreen === 'track_order' && (
//         <LiveOrderTracking setCurrentScreen={setCurrentScreen} />
//       )}

//       {/* ========================================================================= */}
//       {/* SCREEN 8: REFINED MY ACCOUNT SCREEN */}
//       {/* ========================================================================= */}
//       {currentScreen === 'account' && (
//         <PersonalInfo
//           onClose={() => setCurrentScreen('home')}
//           onOpenAddressModal={onOpenAddressModal}
//           onLogout={onGlobalLogout}
//         />
//       )}

//       {/* ========================================================================= */}
//       {/* FLOATING STICKY CART CAPSULE (The Iconic Zepto/Blinkit Bottom Bar) */}
//       {/* ========================================================================= */}
//       {isAuthenticated && cartCount > 0 && currentScreen !== 'cart' && currentScreen !== 'onboarding' && (
//         <div className="absolute bottom-16 left-3 right-3 z-40 animate-in slide-in-from-bottom-3 duration-200">
//           <button
//             onClick={() => {
//               setActiveBottomTab('cart');
//               setCurrentScreen('cart');
//             }}
//             className="w-full bg-[#0b5c38] text-white p-3 rounded-2xl shadow-xl flex items-center justify-between active:scale-98 transition-all border border-emerald-600/40"
//           >
//             <div className="flex items-center gap-2.5">
//               <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center font-bold">
//                 <ShoppingBag className="w-4 h-4" />
//               </div>
//               <div className="text-left">
//                 <span className="text-xs font-black block">
//                   {cartCount} items • ₹{cartTotal}
//                 </span>
//                 {totalSavings > 0 && (
//                   <span className="text-[10px] text-emerald-200 font-semibold block">
//                     You saved ₹{totalSavings}!
//                   </span>
//                 )}
//               </div>
//             </div>

//             <div className="flex items-center gap-1 font-black text-xs bg-white/20 backdrop-blur-xs px-3 py-1.5 rounded-xl">
//               <span>View Cart</span>
//               <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
//             </div>
//           </button>
//         </div>
//       )}

//       {/* ========================================================================= */}
//       {/* ERGONOMIC MOBILE BOTTOM NAVIGATION */}
//       {/* ========================================================================= */}
//       {currentScreen !== 'onboarding' && (
//         <nav className="w-full bg-white border-t border-slate-200/80 px-2 py-2 grid grid-cols-5 items-center gap-1 shrink-0 select-none z-30 shadow-lg">
//           <button
//             onClick={() => {
//               setActiveBottomTab('home');
//               setCurrentScreen('home');
//             }}
//             className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
//               activeBottomTab === 'home' && currentScreen === 'home'
//                 ? 'text-[#0b5c38] font-black'
//                 : 'text-slate-400 hover:text-slate-600'
//             }`}
//           >
//             <Home className="w-5 h-5 stroke-[2.2]" />
//             <span className="text-[9px] leading-none whitespace-nowrap">Home</span>
//           </button>

//           <button
//             onClick={() => {
//               setActiveBottomTab('categories');
//               setCurrentScreen('categories');
//             }}
//             className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
//               activeBottomTab === 'categories' || currentScreen === 'categories'
//                 ? 'text-[#0b5c38] font-black'
//                 : 'text-slate-400 hover:text-slate-600'
//             }`}
//           >
//             <Grid className="w-5 h-5 stroke-[2.2]" />
//             <span className="text-[9px] leading-none whitespace-nowrap">Categories</span>
//           </button>

//           <button
//             onClick={() => {
//               if (!isAuthenticated) {
//                 setActiveBottomTab('account');
//                 setCurrentScreen('account');
//                 return;
//               }
//               setActiveBottomTab('cart');
//               setCurrentScreen('cart');
//             }}
//             className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
//               activeBottomTab === 'cart' || currentScreen === 'cart'
//                 ? 'text-[#0b5c38] font-black'
//                 : 'text-slate-400 hover:text-slate-600'
//             }`}
//             aria-label={isAuthenticated ? 'Open cart' : 'Log in to view cart'}
//           >
//             <ShoppingCart className="w-5 h-5 stroke-[2.2]" />
//             <span className="text-[9px] leading-none whitespace-nowrap">Cart</span>
//           </button>

//           <button
//             onClick={() => {
//               setActiveBottomTab('orders');
//               setCurrentScreen(isAuthenticated ? 'track_order' : 'account');
//             }}
//             className={`w-full min-w-0 flex flex-col items-center gap-1 relative transition-colors ${
//               activeBottomTab === 'orders' || currentScreen === 'track_order'
//                 ? 'text-[#0b5c38] font-black'
//                 : 'text-slate-400 hover:text-slate-600'
//             }`}
//           >
//             <Package className="w-5 h-5 stroke-[2.2]" />
//             <span className="text-[9px] leading-none whitespace-nowrap">Orders</span>
//           </button>

//           <button
//             onClick={() => {
//               setActiveBottomTab('account');
//               setCurrentScreen('account');
//             }}
//             className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
//               activeBottomTab === 'account' || currentScreen === 'account'
//                 ? 'text-[#0b5c38] font-black'
//                 : 'text-slate-400 hover:text-slate-600'
//             }`}
//           >
//             <User className="w-5 h-5 stroke-[2.2]" />
//             <span className="text-[9px] leading-none whitespace-nowrap">Account</span>
//           </button>
//         </nav>
//       )}
//     </div>
//   );
// };

import React, { useState, useEffect, useMemo } from 'react';
import {
  ChevronDown,
  Heart,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  Home,
  Grid,
  Package,
  ShoppingCart,
  User,
  Clock,
  Zap
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';
import type { Product, CartItem, Address } from '../types/grocery';
import { MobileViewBanner } from './mobileview/MobileViewBanner';
import { ExploreCategories } from './mobileview/ExploreCategories';
import { OpenCategoriesDeals } from './mobileview/OpenCategoriesDeals';
import { SearchBarMobileView } from './mobileview/SearchBarMobileView';
import { CategoryView } from './mobileview/CategoryView';
import { InstantSearchResults } from './mobileview/InstantSearchResults';
import { ProductDetailDescription } from './mobileview/ProductDetailDescription';
import { PRODUCTS } from '../data/mockData';
import { OnboardingMobileView } from './mobileview/OnboardingMobileView';
import { ProfileHeaderIcon } from './mobileview/ProfileHeaderIcon';
import { PersonalInfo } from './mobileview/PersonalInfo';
import { RefinedBillCart } from './mobileview/RefinedBillCart';
import { LiveOrderTracking } from './mobileview/LiveOrderTracking';

interface MobileAppViewProps {
  cartItems: CartItem[];
  isAuthenticated: boolean;
  savedProductIds: string[];
  selectedAddress: Address;
  onAddToCart: (product: Product, quantity?: number) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onToggleSave: (productId: string) => void;
  onOpenAddressModal: () => void;
  onCheckout: (paymentMethod: string) => Promise<void>;
  onGlobalLogout: () => void;
}

type MobileScreen =
  | 'onboarding'
  | 'home'
  | 'categories'
  | 'product_detail'
  | 'cart'
  | 'track_order'
  | 'account'
  | 'search_results';

export const MobileAppView: React.FC<MobileAppViewProps> = ({
  cartItems,
  isAuthenticated,
  savedProductIds,
  selectedAddress,
  onAddToCart,
  onUpdateQuantity,
  onToggleSave,
  onOpenAddressModal,
  onCheckout,
  onGlobalLogout
}) => {
  // Navigation & Screen States
  const [currentScreen, setCurrentScreen] = useState<MobileScreen>('onboarding');
  const [activeBottomTab, setActiveBottomTab] = useState<'home' | 'categories' | 'cart' | 'orders' | 'account'>('home');

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/users/me`, { credentials: 'include' })
      .then((response) => {
        if (active && response.ok) setCurrentScreen('home');
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);
  
  // Category Selection
  const [selectedMobileCategory, setSelectedMobileCategory] = useState<string>('fruits-veg');
  const [selectedSubFilter, setSelectedSubFilter] = useState<string>('all');
  
  // Search State
  const [mobileSearchQuery, setMobileSearchQuery] = useState<string>('');
  
  // Dynamic Animated Search Placeholder (Zepto/Blinkit style)
  const searchSuggestions = [
    'til laddu, gajak & chikki',
    'moong dal, rice & desi ghee',
    'fresh tomatoes & potatoes',
    'milk, bread & butter',
    'peanuts, popcorn & rewari',
    'atta, basmati rice & dal'
  ];
  const [suggestionIndex, setSuggestionIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSuggestionIndex((prev) => (prev + 1) % searchSuggestions.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [searchSuggestions.length]);

  // Product Detail State
  const [activeMobileProduct, setActiveMobileProduct] = useState<Product | null>(PRODUCTS[0]);
  const [detailQuantity, setDetailQuantity] = useState<number>(1);

  // Cart Tip & Addon State
  const [selectedTip, setSelectedTip] = useState<number>(20);

  // Derived Calculations
  const cartTotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [cartItems]
  );
  const cartOriginalTotal = useMemo(
    () => cartItems.reduce((acc, item) => acc + (item.product.originalPrice || item.product.price * 1.25) * item.quantity, 0),
    [cartItems]
  );
  const totalSavings = Math.max(0, Math.round(cartOriginalTotal - cartTotal));
  const cartCount = useMemo(
    () => cartItems.reduce((acc, item) => acc + item.quantity, 0),
    [cartItems]
  );

  // Filtered Products for Search
  const searchResults = useMemo(() => {
    if (!mobileSearchQuery.trim()) return [];
    const query = mobileSearchQuery.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query)
    );
  }, [mobileSearchQuery]);

  // Filtered Products for 2-Pane Categories Screen
  const categoryProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedMobileCategory === 'all') return true;
      if (selectedMobileCategory === 'fruits-veg') {
        if (selectedSubFilter === 'fruits') return p.name.includes('Apple') || p.name.includes('Banana');
        if (selectedSubFilter === 'vegetables') return !p.name.includes('Apple') && !p.name.includes('Banana');
        return p.category === 'fruits-veg';
      }
      return p.category === selectedMobileCategory;
    });
  }, [selectedMobileCategory, selectedSubFilter]);

  // Featured Shelves
  const flashDeals = PRODUCTS.filter((p) => p.originalPrice && p.originalPrice > p.price);
  const farmProduce = PRODUCTS.filter((p) => p.category === 'fruits-veg');
  const dairyBakery = PRODUCTS.filter((p) => p.category === 'dairy-eggs' || p.category === 'bakery');

  // Navigation Helpers
  const handleOpenCategory = (categoryId: string) => {
    setSelectedMobileCategory(categoryId);
    setSelectedSubFilter('all');
    setActiveBottomTab('categories');
    setCurrentScreen('categories');
  };

  const handleViewProduct = (product: Product) => {
    setActiveMobileProduct(product);
    setDetailQuantity(1);
    setCurrentScreen('product_detail');
  };

  // Reusable Zepto/Blinkit ADD Button Component (Festive Saffron & Blue)
  const renderAddButton = (product: Product) => {
    const itemInCart = cartItems.find((i) => i.product.id === product.id);

    if (itemInCart) {
      return (
        <div className="flex items-center justify-between bg-[#d97706] text-white rounded-lg px-1.5 py-1 text-xs font-bold shadow-sm w-20 h-7 select-none animate-in fade-in zoom-in duration-150">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onUpdateQuantity(product.id, itemInCart.quantity - 1);
            }}
            className="w-5 h-5 flex items-center justify-center rounded hover:bg-[#b45309] active:scale-90 transition-transform"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
          <span className="font-extrabold text-xs font-mono">{itemInCart.quantity}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onUpdateQuantity(product.id, itemInCart.quantity + 1);
            }}
            className="w-5 h-5 flex items-center justify-center rounded hover:bg-[#b45309] active:scale-90 transition-transform"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>
      );
    }

    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
        className="w-20 h-7 rounded-lg bg-amber-50/70 border border-[#d97706] text-[#b45309] hover:bg-[#d97706] hover:text-white font-black text-[11px] uppercase tracking-wider flex items-center justify-center shadow-xs active:scale-95 transition-all select-none group"
      >
        <span className="group-hover:tracking-widest transition-all">ADD</span>
        <Plus className="w-3 h-3 ml-0.5 stroke-3" />
      </button>
    );
  };

  // Reusable Zepto/Blinkit Product Card Component (Festive Warm Theme)
  const renderProductCard = (product: Product, isCompact = false) => {
    const isSaved = savedProductIds.includes(product.id);
    const originalPrice = product.originalPrice || Math.round(product.price * 1.25);
    const discount = originalPrice > product.price ? Math.round(((originalPrice - product.price) / originalPrice) * 100) : 0;

    return (
      <div
        key={product.id}
        onClick={() => handleViewProduct(product)}
        className={`bg-white rounded-2xl border border-amber-100/90 p-2.5 flex flex-col justify-between cursor-pointer hover:border-amber-300 transition-all shadow-xs relative group ${
          isCompact ? 'w-36 shrink-0' : 'w-full'
        }`}
      >
        {/* Top Floating Badge & Heart */}
        <div className="flex items-center justify-between w-full mb-1">
          {discount > 0 ? (
            <span className="bg-[#1e3a8a] text-amber-300 text-[9px] font-black px-1.5 py-0.5 rounded-md tracking-tight uppercase">
              {discount}% OFF
            </span>
          ) : (
            <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-amber-700/70">
              <Zap className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
              <span>10 MINS</span>
            </span>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(product.id);
            }}
            className="p-1 rounded-full text-slate-300 hover:text-rose-500 active:scale-90 transition-transform"
            aria-label="Save to wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* Product Image with Soft Warm Canvas */}
        <div className="w-full h-24 rounded-xl bg-amber-50/50 flex items-center justify-center p-1.5 relative overflow-hidden group-hover:scale-102 transition-transform">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain filter drop-shadow-xs"
            loading="lazy"
          />
          {/* Quick ETA Badge */}
          <div className="absolute bottom-1 left-1 bg-white/95 backdrop-blur-xs px-1.5 py-0.5 rounded text-[8px] font-extrabold text-slate-700 shadow-2xs flex items-center gap-0.5">
            <Clock className="w-2.5 h-2.5 text-[#d97706]" />
            <span>12 MINS</span>
          </div>
        </div>

        {/* Product Meta */}
        <div className="mt-2 flex-1 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-slate-900 line-clamp-2 leading-tight group-hover:text-[#1e3a8a] transition-colors">
              {product.name}
            </h4>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">{product.weight}</p>
          </div>

          {/* Pricing & Add Stepper */}
          <div className="mt-2 pt-1 flex items-center justify-between border-t border-amber-100/70">
            <div className="flex flex-col">
              <span className="text-xs font-black text-slate-900 font-mono tracking-tight">
                ₹{product.price}
              </span>
              {originalPrice > product.price && (
                <span className="text-[9px] text-slate-400 line-through font-mono">
                  ₹{originalPrice}
                </span>
              )}
            </div>

            {renderAddButton(product)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full min-h-screen bg-amber-50/40 flex flex-col relative max-w-md mx-auto shadow-2xl overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* ========================================================================= */}
      {/* SCREEN 1: ONBOARDING / WELCOME SCREEN */}
      {/* ========================================================================= */}
      {currentScreen === 'onboarding' && (
        <OnboardingMobileView
          onStartShopping={() => {
            setCurrentScreen('home');
          }}
        />
      )}

      {/* ========================================================================= */}
      {/* SCREEN 2: BLINKIT / ZEPTO SIGNATURE MOBILE HOME SCREEN */}
      {/* ========================================================================= */}
      {currentScreen === 'home' && (
        <div className="flex-1 flex flex-col overflow-hidden bg-linear-to-b from-amber-50/80 via-orange-50/30 to-slate-50">
          {/* THE FAMOUS ZEPTO/BLINKIT TOP APP BAR (Warm Makar Sankranti Tint) */}
          <div className="bg-linear-to-r from-amber-50 via-white to-orange-50/70 px-4 pt-3 pb-2.5 border-b border-amber-200/60 shadow-2xs space-y-2.5 shrink-0 z-30">
            {/* Row 1: Brand Logo & Name + ETA + Address + Account Avatar */}
            <div className="flex items-center justify-between gap-2">
              {/* Brand Logo & Name */}
              <div className="flex items-center gap-2 shrink-0">
                <img
                  src="/logo.png"
                  alt="Parchuna"
                  className="w-8 h-8 rounded-lg bg-white border border-amber-200 object-contain shadow-xs"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-base font-black tracking-tight text-[#1e3a8a] font-['Outfit'] leading-none">
                      Parchuna
                    </span>
                    {/* 20m High Contrast Pill */}
                    <div className="bg-linear-to-r from-amber-400 to-yellow-400 text-slate-950 px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow-2xs">
                      <Zap className="w-2.5 h-2.5 fill-slate-950 text-slate-950" />
                      <span className="text-[9px] font-black tracking-tight leading-none">20m</span>
                    </div>
                  </div>
                  {/* Location trigger */}
                  <button
                    onClick={onOpenAddressModal}
                    className="flex items-center gap-1 text-left group max-w-42.5"
                  >
                    <span className="text-[10px] font-bold text-slate-700 truncate">
                      {selectedAddress.label || 'Home'} - {selectedAddress.locality}
                    </span>
                    <ChevronDown className="w-3 h-3 text-amber-700 group-hover:text-[#1e3a8a] shrink-0" />
                  </button>
                </div>
              </div>

              {/* Right Profile / Tour Button with Marigold Garland */}
              <ProfileHeaderIcon onOpenProfile={() => setCurrentScreen('account')} />
            </div>

            <SearchBarMobileView 
              setCurrentScreen={setCurrentScreen}
              searchSuggestions={searchSuggestions}
              suggestionIndex={suggestionIndex}
              handleOpenCategory={handleOpenCategory}
            />
          </div>

          {/* MAIN SCROLLABLE HOME CONTENT */}
          <div className={`flex-1 overflow-y-auto space-y-4 p-3.5 scrollbar-none ${cartCount > 0 ? 'pb-20' : 'pb-4'}`}>
            {/* PROMOTIONAL BANNER CAROUSEL (Zepto/Blinkit style) */}
            <MobileViewBanner />

            {/* SHOP BY CATEGORY (Iconic 8-Grid Tiles matching Zepto/Blinkit) */}
            <ExploreCategories onCategorySelect={handleOpenCategory} />

            <OpenCategoriesDeals 
              handleOpenCategory={handleOpenCategory}
              flashDeals={flashDeals}
              farmProduce={farmProduce}
              dairyBakery={dairyBakery}
              renderProductCard={renderProductCard}
            />
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SCREEN 3: THE LEGENDARY TWO-PANE CATEGORY VIEW (Blinkit & Zepto hallmark) */}
      {/* ========================================================================= */}
      {currentScreen === 'categories' && (
        <CategoryView 
          setActiveBottomTab={setActiveBottomTab}
          setCurrentScreen={setCurrentScreen}
          selectedMobileCategory={selectedMobileCategory}
          setSelectedMobileCategory={setSelectedMobileCategory}
          selectedSubFilter={selectedSubFilter}
          setSelectedSubFilter={setSelectedSubFilter}
          categoryProducts={categoryProducts}
          renderProductCard={renderProductCard}
        />
      )}

      {/* ========================================================================= */}
      {/* SCREEN 4: INSTANT SEARCH RESULTS SCREEN */}
      {/* ========================================================================= */}
      {currentScreen === 'search_results' && (
        <InstantSearchResults
          mobileSearchQuery={mobileSearchQuery}
          setMobileSearchQuery={setMobileSearchQuery}
          setCurrentScreen={setCurrentScreen}
          searchResults={searchResults}
          renderProductCard={renderProductCard}
        />
      )}

      {/* ========================================================================= */}
      {/* SCREEN 5: REFINED PRODUCT DETAIL SCREEN */}
      {/* ========================================================================= */}
      {currentScreen === 'product_detail' && activeMobileProduct && (
        <ProductDetailDescription
          setCurrentScreen={setCurrentScreen}
          activeMobileProduct={activeMobileProduct}
          onToggleSave={onToggleSave}
          savedProductIds={savedProductIds}
          detailQuantity={detailQuantity}
          setDetailQuantity={setDetailQuantity}
          onAddToCart={onAddToCart}
        />
      )}

      {/* ========================================================================= */}
      {/* SCREEN 6: REFINED CART & BILL SCREEN (Blinkit / Zepto Style) */}
      {/* ========================================================================= */}
      {currentScreen === 'cart' && (
        <RefinedBillCart
          setCurrentScreen={setCurrentScreen}
          cartCount={cartCount}
          cartItems={cartItems}
          selectedAddress={selectedAddress}
          onOpenAddressModal={onOpenAddressModal}
          onUpdateQuantity={onUpdateQuantity}
          selectedTip={selectedTip}
          setSelectedTip={setSelectedTip}
          cartTotal={cartTotal}
          totalSavings={totalSavings}
          onCheckout={onCheckout}
          isAuthenticated={isAuthenticated}
        />
      )}

      {/* ========================================================================= */}
      {/* SCREEN 7: LIVE ORDER TRACKING SCREEN (Blinkit / Zepto Style) */}
      {/* ========================================================================= */}
      {currentScreen === 'track_order' && (
        <LiveOrderTracking setCurrentScreen={setCurrentScreen} />
      )}

      {/* ========================================================================= */}
      {/* SCREEN 8: REFINED MY ACCOUNT SCREEN */}
      {/* ========================================================================= */}
      {currentScreen === 'account' && (
        <PersonalInfo
          onClose={() => setCurrentScreen('home')}
          onOpenAddressModal={onOpenAddressModal}
          onLogout={onGlobalLogout}
        />
      )}

      {/* ========================================================================= */}
      {/* FLOATING STICKY CART CAPSULE (Festive Royal Blue & Golden Yellow) */}
      {/* ========================================================================= */}
      {isAuthenticated && cartCount > 0 && currentScreen !== 'cart' && currentScreen !== 'onboarding' && (
        <div className="absolute bottom-16 left-3 right-3 z-40 animate-in slide-in-from-bottom-3 duration-200">
          <button
            onClick={() => {
              setActiveBottomTab('cart');
              setCurrentScreen('cart');
            }}
            className="w-full bg-linear-to-r from-[#1e3a8a] to-[#1d4ed8] text-white p-3 rounded-2xl shadow-xl flex items-center justify-between active:scale-98 transition-all border border-amber-400/50"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-400/25 backdrop-blur-xs flex items-center justify-center font-bold text-amber-300">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div className="text-left">
                <span className="text-xs font-black block">
                  {cartCount} items • ₹{cartTotal}
                </span>
                {totalSavings > 0 && (
                  <span className="text-[10px] text-amber-300 font-semibold block">
                    You saved ₹{totalSavings}!
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 font-black text-xs bg-amber-400 text-slate-950 px-3 py-1.5 rounded-xl">
              <span>View Cart</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ERGONOMIC MOBILE BOTTOM NAVIGATION (Saffron Active State) */}
      {/* ========================================================================= */}
      {currentScreen !== 'onboarding' && (
        <nav className="w-full bg-white border-t border-amber-200/70 px-2 py-2 grid grid-cols-5 items-center gap-1 shrink-0 select-none z-30 shadow-lg">
          <button
            onClick={() => {
              setActiveBottomTab('home');
              setCurrentScreen('home');
            }}
            className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
              activeBottomTab === 'home' && currentScreen === 'home'
                ? 'text-[#d97706] font-black'
                : 'text-slate-400 hover:text-amber-600'
            }`}
          >
            <Home className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] leading-none whitespace-nowrap">Home</span>
          </button>

          <button
            onClick={() => {
              setActiveBottomTab('categories');
              setCurrentScreen('categories');
            }}
            className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
              activeBottomTab === 'categories' || currentScreen === 'categories'
                ? 'text-[#d97706] font-black'
                : 'text-slate-400 hover:text-amber-600'
            }`}
          >
            <Grid className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] leading-none whitespace-nowrap">Categories</span>
          </button>

          <button
            onClick={() => {
              if (!isAuthenticated) {
                setActiveBottomTab('account');
                setCurrentScreen('account');
                return;
              }
              setActiveBottomTab('cart');
              setCurrentScreen('cart');
            }}
            className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
              activeBottomTab === 'cart' || currentScreen === 'cart'
                ? 'text-[#d97706] font-black'
                : 'text-slate-400 hover:text-amber-600'
            }`}
            aria-label={isAuthenticated ? 'Open cart' : 'Log in to view cart'}
          >
            <ShoppingCart className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] leading-none whitespace-nowrap">Cart</span>
          </button>

          <button
            onClick={() => {
              setActiveBottomTab('orders');
              setCurrentScreen(isAuthenticated ? 'track_order' : 'account');
            }}
            className={`w-full min-w-0 flex flex-col items-center gap-1 relative transition-colors ${
              activeBottomTab === 'orders' || currentScreen === 'track_order'
                ? 'text-[#d97706] font-black'
                : 'text-slate-400 hover:text-amber-600'
            }`}
          >
            <Package className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] leading-none whitespace-nowrap">Orders</span>
          </button>

          <button
            onClick={() => {
              setActiveBottomTab('account');
              setCurrentScreen('account');
            }}
            className={`w-full min-w-0 flex flex-col items-center gap-1 transition-colors ${
              activeBottomTab === 'account' || currentScreen === 'account'
                ? 'text-[#d97706] font-black'
                : 'text-slate-400 hover:text-amber-600'
            }`}
          >
            <User className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] leading-none whitespace-nowrap">Account</span>
          </button>
        </nav>
      )}
    </div>
  );
};