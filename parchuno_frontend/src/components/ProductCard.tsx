import React from 'react';
import { Heart, Star, Plus, Minus } from 'lucide-react';
import type { Product } from '../types/grocery';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  isSaved: boolean;
  onAddToCart: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onToggleSave: (productId: string) => void;
  onOpenDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  quantityInCart,
  isSaved,
  onAddToCart,
  onUpdateQuantity,
  onToggleSave,
  onOpenDetails
}) => {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-3.5 flex flex-col justify-between hover:border-emerald-200/90 hover:shadow-md hover:shadow-emerald-900/5 transition-all group relative">
      {/* Top row: Discount tag (if applicable) & Wishlist Button */}
      <div className="flex items-center justify-between w-full relative z-10 mb-1">
        {product.originalPrice && product.originalPrice > product.price ? (
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
          </span>
        ) : (
          <span />
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(product.id);
          }}
          className={`p-1.5 rounded-full transition-colors cursor-pointer ${
            isSaved
              ? 'text-rose-500 bg-rose-50'
              : 'text-slate-300 hover:text-rose-500 hover:bg-slate-50'
          }`}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
        </button>
      </div>

      {/* Real Product Photo Stage (Clean, uncropped with gentle zoom) */}
      <div
        onClick={() => onOpenDetails(product)}
        className="w-full h-36 rounded-xl bg-slate-50/70 p-2.5 flex items-center justify-center cursor-pointer my-1 group-hover:bg-emerald-50/20 transition-all overflow-hidden relative"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300 filter drop-shadow-xs select-none"
          loading="lazy"
          onError={(e) => {
            // fallback
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80';
          }}
        />
      </div>

      {/* Product Info */}
      <div className="space-y-1 mt-1">
        <h3
          onClick={() => onOpenDetails(product)}
          className="text-sm font-bold text-slate-800 hover:text-emerald-800 transition-colors line-clamp-1 cursor-pointer"
        >
          {product.name}
        </h3>
        <p className="text-xs text-slate-400 font-medium">{product.weight}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <div className="flex items-center text-amber-500">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
          </div>
          <span className="text-xs font-semibold text-slate-700">{product.rating}</span>
          <span className="text-[11px] text-slate-400">({product.reviewsCount})</span>
        </div>

        {/* Price Row */}
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-base font-extrabold text-slate-900 font-mono tabular-nums">
            ₹{product.price}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-slate-400 line-through font-mono tabular-nums">
              ₹{product.originalPrice}
            </span>
          )}
        </div>
      </div>

      {/* Add To Cart or Quantity Stepper */}
      <div className="pt-3">
        {quantityInCart === 0 ? (
          <button
            onClick={() => onAddToCart(product)}
            className="w-full py-2 px-3 rounded-xl bg-[#0b5c38] text-white font-semibold text-xs hover:bg-[#094b2e] active:scale-[0.98] transition-all flex items-center justify-center gap-1 cursor-pointer shadow-xs"
          >
            <span>Add to Cart</span>
          </button>
        ) : (
          <div className="w-full py-1 px-2 rounded-xl bg-[#0b5c38] text-white flex items-center justify-between shadow-xs">
            <button
              onClick={() => onUpdateQuantity(product.id, quantityInCart - 1)}
              className="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-bold font-mono px-2">{quantityInCart}</span>
            <button
              onClick={() => onUpdateQuantity(product.id, quantityInCart + 1)}
              className="w-7 h-7 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};