import React from 'react';
import { X, Heart, Star, ShieldCheck, Leaf, MapPin, Plus, Minus, ShoppingBag } from 'lucide-react';
import type { Product } from '../types/grocery';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  quantityInCart: number;
  isSaved: boolean;
  onAddToCart: (product: Product, quantity?: number) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onToggleSave: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  quantityInCart,
  isSaved,
  onAddToCart,
  onUpdateQuantity,
  onToggleSave
}) => {
  const [localQty, setLocalQty] = React.useState(quantityInCart > 0 ? quantityInCart : 1);

  React.useEffect(() => {
    setLocalQty(quantityInCart > 0 ? quantityInCart : 1);
  }, [quantityInCart, product]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="p-4 px-6 flex items-center justify-between border-b border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Product Details
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(product.id)}
              className={`p-2 rounded-full transition-colors ${
                isSaved ? 'text-rose-500 bg-rose-50' : 'text-slate-400 hover:bg-slate-100'
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-rose-500' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Large Visual */}
          <div className="w-full h-64 bg-slate-50 rounded-2xl flex items-center justify-center p-4 relative overflow-hidden border border-slate-100">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-contain filter drop-shadow-md select-none"
            />
            {product.origin && (
              <span className="absolute bottom-3 left-3 text-[11px] font-medium text-emerald-800 bg-white/95 px-2.5 py-1 rounded-full border border-emerald-100 shadow-xs flex items-center gap-1 z-10">
                <MapPin className="w-3 h-3 text-emerald-600" />
                {product.origin}
              </span>
            )}
          </div>

          {/* Title & Pricing */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between">
              <h2 className="text-2xl font-bold text-slate-900 font-['Outfit']">{product.name}</h2>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-slate-900 font-mono">
                  ₹{product.price}
                </span>
                <span className="text-xs text-slate-400">/{product.weight}</span>
              </div>
            </div>

            {/* Ratings & reviews badge */}
            <div className="flex items-center gap-2 text-xs">
              <div className="flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-0.5 rounded-md font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <span>{product.rating}</span>
              </div>
              <span className="text-slate-400 font-medium">({product.reviewsCount} reviews)</span>
              <span className="text-slate-300">•</span>
              <span className="text-emerald-700 font-semibold">In Stock</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
              {product.description}
            </p>
          </div>

          {/* Value Badges (matching design) */}
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-2.5 text-center">
              <Leaf className="w-4 h-4 text-emerald-700 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-emerald-900 block leading-tight">100% Fresh</span>
            </div>
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-2.5 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-700 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-emerald-900 block leading-tight">No Chemicals</span>
            </div>
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-2.5 text-center">
              <MapPin className="w-4 h-4 text-emerald-700 mx-auto mb-1" />
              <span className="text-[11px] font-bold text-emerald-900 block leading-tight">Locally Sourced</span>
            </div>
          </div>
        </div>

        {/* Footer with Quantity Stepper and Add To Cart */}
        <div className="p-4 px-6 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between gap-4">
          {/* Stepper */}
          <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-2xs">
            <button
              onClick={() => {
                if (localQty > 1) {
                  const next = localQty - 1;
                  setLocalQty(next);
                  if (quantityInCart > 0) onUpdateQuantity(product.id, next);
                }
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center font-mono font-bold text-sm text-slate-800">
              {localQty}
            </span>
            <button
              onClick={() => {
                const next = localQty + 1;
                setLocalQty(next);
                if (quantityInCart > 0) onUpdateQuantity(product.id, next);
              }}
              className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add / Update Cart CTA */}
          <button
            onClick={() => {
              if (quantityInCart === 0) {
                onAddToCart(product, localQty);
              }
              onClose();
            }}
            className="flex-1 py-3 px-5 rounded-xl bg-[#0b5c38] text-white font-semibold text-xs sm:text-sm hover:bg-[#094b2e] shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{quantityInCart > 0 ? 'Update In Cart' : `Add to Cart • ₹${product.price * localQty}`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
