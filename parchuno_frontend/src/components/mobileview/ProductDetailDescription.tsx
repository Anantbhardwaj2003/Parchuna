import React from 'react';
import { ArrowLeft, Heart, Clock, Star, Sparkles, ShieldCheck, MapPin, Zap } from 'lucide-react';
import type { Product } from '../../types/grocery';

interface ProductDetailDescriptionProps {
  setCurrentScreen: (screen: any) => void;
  activeMobileProduct: Product;
  onToggleSave: (productId: string) => void;
  savedProductIds: string[];
  detailQuantity: number;
  setDetailQuantity: (qty: number) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailDescription: React.FC<ProductDetailDescriptionProps> = ({
  setCurrentScreen,
  activeMobileProduct,
  onToggleSave,
  savedProductIds,
  detailQuantity,
  setDetailQuantity,
  onAddToCart
}) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-50 relative">
      {/* Floating Header */}
      <div className="absolute top-0 left-0 right-0 z-10 px-4 py-3 flex items-center justify-between pointer-events-none mt-2">
        <button
          onClick={() => setCurrentScreen('home')}
          className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-[14px] shadow-sm flex items-center justify-center text-slate-700 pointer-events-auto active:scale-95 transition-transform border border-slate-100"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => onToggleSave(activeMobileProduct.id)}
          className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-[14px] shadow-sm flex items-center justify-center text-slate-700 pointer-events-auto active:scale-95 transition-transform border border-slate-100"
        >
          <Heart
            className={`w-5 h-5 ${
              savedProductIds.includes(activeMobileProduct.id)
                ? 'fill-rose-500 text-rose-500'
                : ''
            }`}
          />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-24 scrollbar-none">
        {/* Hero Image Section - Edge to Edge */}
        <div className="w-full h-[45vh] bg-white relative flex items-center justify-center p-8 border-b border-slate-100 shrink-0">
          <img
            src={activeMobileProduct.imageUrl}
            alt={activeMobileProduct.name}
            className="w-full h-full object-contain filter drop-shadow-xl hover:scale-105 transition-transform duration-500 ease-out"
          />
          {/* Superfast Badge floating on image */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md border border-slate-100 text-[#0b5c38] text-[10px] font-black px-2.5 py-1 rounded-[10px] flex items-center gap-1.5 shadow-sm">
            <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
            <span>10 MINS DELIVERY</span>
          </div>
        </div>

        <div className="px-4 py-3.5 space-y-3.5 bg-white shrink-0">
          {/* Title and Meta */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black text-[#0b5c38] bg-emerald-50 px-2 py-1 rounded-[6px] uppercase tracking-widest">
                {activeMobileProduct.category}
              </span>
              <div className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-[8px] border border-slate-100 text-slate-600 text-[11px] font-bold">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{activeMobileProduct.rating || '4.8'}</span>
                <span className="text-slate-400 font-medium">({activeMobileProduct.reviewsCount || 120})</span>
              </div>
            </div>

            <h2 className="text-[24px] font-black text-slate-900 font-['Outfit'] leading-tight tracking-tight">
              {activeMobileProduct.name}
            </h2>
            <p className="text-[13px] text-slate-500 font-bold">{activeMobileProduct.weight}</p>
          </div>

          {/* Pricing Section */}
          <div className="flex items-center justify-between mt-1.5">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="text-[28px] font-black text-slate-900 font-mono tracking-tighter">
                  ₹{activeMobileProduct.price}
                </span>
                {activeMobileProduct.originalPrice && activeMobileProduct.originalPrice > activeMobileProduct.price && (
                  <span className="text-sm font-semibold text-slate-400 line-through font-mono">
                    ₹{activeMobileProduct.originalPrice}
                  </span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inclusive of all taxes</p>
            </div>
            
            {activeMobileProduct.originalPrice && activeMobileProduct.originalPrice > activeMobileProduct.price && (
              <div className="bg-gradient-to-tr from-rose-500 to-pink-500 text-white px-3 py-1.5 rounded-[12px] shadow-sm transform -rotate-2">
                <span className="text-[14px] font-black block leading-none">
                  {Math.round(((activeMobileProduct.originalPrice - activeMobileProduct.price) / activeMobileProduct.originalPrice) * 100)}% OFF
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Info Blocks (Grey Background separation) */}
        <div className="mt-1.5 bg-white px-4 py-3.5 space-y-3.5 shrink-0">
          <h3 className="text-[15px] font-black text-slate-900 font-['Outfit']">Why shop from Parchuna?</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-[14px] bg-emerald-50 flex items-center justify-center shrink-0 border border-emerald-100">
                <Clock className="w-5 h-5 text-[#0b5c38]" />
              </div>
              <div className="pt-0.5">
                <h4 className="text-[13px] font-bold text-slate-900">Superfast Delivery</h4>
                <p className="text-[11.5px] text-slate-500 font-medium leading-snug mt-0.5">Get your order delivered to your doorstep at the earliest from dark stores near you.</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-[14px] bg-purple-50 flex items-center justify-center shrink-0 border border-purple-100">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <div className="pt-0.5">
                <h4 className="text-[13px] font-bold text-slate-900">Best Prices & Offers</h4>
                <p className="text-[11.5px] text-slate-500 font-medium leading-snug mt-0.5">Cheaper prices than your local supermarket, great cashback offers to top it off.</p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-[14px] bg-amber-50 flex items-center justify-center shrink-0 border border-amber-100">
                <ShieldCheck className="w-5 h-5 text-amber-600" />
              </div>
              <div className="pt-0.5">
                <h4 className="text-[13px] font-bold text-slate-900">Wide Assortment</h4>
                <p className="text-[11.5px] text-slate-500 font-medium leading-snug mt-0.5">Choose from 5000+ products across food, personal care, household & other categories.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="mt-1.5 bg-white px-4 py-3.5 space-y-2 shrink-0 pb-8">
          <h3 className="text-[15px] font-black text-slate-900 font-['Outfit']">Product Details</h3>
          <p className="text-[12.5px] text-slate-600 font-medium leading-relaxed">
            {activeMobileProduct.description}
          </p>
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-slate-400" />
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              Origin: {activeMobileProduct.origin || 'Haryana Local Farm Hub'}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-white border-t border-slate-100 shadow-[0_-8px_20px_rgba(0,0,0,0.04)] flex items-center gap-3 z-20">
        <div className="flex items-center bg-slate-50 rounded-[16px] px-1 py-1 border border-slate-200">
          <button
            onClick={() => setDetailQuantity(Math.max(1, detailQuantity - 1))}
            className="w-10 h-10 flex items-center justify-center font-black text-slate-700 bg-white rounded-[12px] shadow-sm border border-slate-100 active:scale-95 transition-transform"
          >
            -
          </button>
          <span className="w-10 text-center text-[15px] font-black font-mono text-slate-800">{detailQuantity}</span>
          <button
            onClick={() => setDetailQuantity(detailQuantity + 1)}
            className="w-10 h-10 flex items-center justify-center font-black text-[#0b5c38] bg-white rounded-[12px] shadow-sm border border-slate-100 active:scale-95 transition-transform"
          >
            +
          </button>
        </div>

        <button
          onClick={() => {
            onAddToCart(activeMobileProduct, detailQuantity);
            setCurrentScreen('cart');
          }}
          className="flex-1 h-[48px] rounded-[16px] bg-[#0b5c38] hover:bg-[#094d2f] text-white font-black text-[15px] shadow-[0_4px_12px_rgba(11,92,56,0.2)] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
        >
          <span>Add to Cart</span>
          <div className="w-1 h-1 bg-white/40 rounded-full" />
          <span className="font-mono">₹{activeMobileProduct.price * detailQuantity}</span>
        </button>
      </div>
    </div>
  );
};
