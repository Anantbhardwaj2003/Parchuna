import React from 'react';
import { ArrowLeft, ShoppingBag, Zap, Minus, Plus, ArrowRight, Banknote, CheckCircle2 } from 'lucide-react';
import type { CartItem } from '../../types/grocery';
import { API_BASE_URL } from '../../config/api';

const MINIMUM_ORDER_VALUE = 200;

interface RefinedBillCartProps {
  setCurrentScreen: (screen: any) => void;
  cartCount: number;
  cartItems: CartItem[];
  selectedAddress: any;
  onOpenAddressModal: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  selectedTip: number;
  setSelectedTip: (tip: number) => void;
  cartTotal: number;
  totalSavings: number;
  onCheckout: (paymentMethod: string) => Promise<void>;
  isAuthenticated: boolean;
}

export const RefinedBillCart: React.FC<RefinedBillCartProps> = ({
  setCurrentScreen,
  cartCount,
  cartItems,
  selectedAddress,
  onOpenAddressModal,
  onUpdateQuantity,
  selectedTip,
  cartTotal,
  totalSavings,
  onCheckout,
  isAuthenticated
}) => {
  const amountToUnlock = Math.max(0, MINIMUM_ORDER_VALUE - cartTotal);
  const canPlaceOrder = amountToUnlock === 0;

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-100/70">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-slate-100 flex items-center justify-between shrink-0 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCurrentScreen('home')}
            className="p-1 rounded-full hover:bg-slate-100 text-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Parchuna"
              className="w-7 h-7 rounded-lg bg-white border border-slate-100 object-contain shadow-2xs"
            />
            <div>
              <h3 className="text-sm font-black text-slate-900 font-['Outfit'] leading-none">
                Parchuna Cart
              </h3>
              <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Express 10-15m</p>
            </div>
          </div>
        </div>
        <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">{cartCount} items</span>
      </div>

      {/* Cart Contents */}
      {!isAuthenticated ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3">
          <div className="w-20 h-20 rounded-full bg-emerald-50 text-[#0b5c38] flex items-center justify-center">
            <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
          </div>
          <h4 className="text-sm font-black text-slate-900">Log in to view your cart</h4>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
            Your saved items are available when you are signed in.
          </p>
          <button
            onClick={() => setCurrentScreen('account')}
            className="px-6 py-2.5 rounded-xl bg-[#0b5c38] text-white text-xs font-black shadow-sm"
          >
            Go to Account
          </button>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3">
          <div className="w-20 h-20 rounded-full bg-emerald-50 text-[#0b5c38] flex items-center justify-center">
            <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
          </div>
          <h4 className="text-sm font-black text-slate-900">Your basket is empty</h4>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
            Add farm fresh veggies, dairy, snacks & groceries to unlock 10-15 minute delivery!
          </p>
          <button
            onClick={() => setCurrentScreen('home')}
            className="px-6 py-2.5 rounded-xl bg-[#0b5c38] text-white text-xs font-black shadow-sm"
          >
            Browse Catalog
          </button>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3 pb-24 scrollbar-none">
          {/* Delivery ETA Strip */}
          <div className="bg-white rounded-2xl p-3 border border-emerald-100 flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
                <Zap className="w-5 h-5 fill-slate-950" />
              </div>
              <div>
                <h4 className="text-xs font-black text-slate-900">Delivery in 10–15 mins</h4>
                <p className="text-[10px] text-slate-500 font-medium">
                  To {selectedAddress.label || 'Home'}: {selectedAddress.locality}
                </p>
              </div>
            </div>
            <button
              onClick={onOpenAddressModal}
              className="text-[11px] font-bold text-[#0b5c38] hover:underline"
            >
              Change
            </button>
          </div>

          {/* Items List */}
          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 shadow-2xs">
            {cartItems.map((item) => (
              <div key={item.product.id} className="p-3 flex items-center justify-between gap-3">
                <div className="w-12 h-12 bg-slate-50 rounded-xl p-1 shrink-0 overflow-hidden border border-slate-100">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 truncate">{item.product.name}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">{item.product.weight}</p>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-xs font-black text-slate-900 font-mono">
                      ₹{item.product.price}
                    </span>
                    {item.product.originalPrice && (
                      <span className="text-[10px] text-slate-400 line-through font-mono">
                        ₹{item.product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {/* Stepper */}
                <div className="flex items-center bg-[#0b5c38] text-white rounded-lg px-1.5 py-1 text-xs font-bold w-18 justify-between shadow-2xs">
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                    className="w-4 h-4 flex items-center justify-center hover:bg-emerald-800 rounded"
                  >
                    <Minus className="w-3 h-3 stroke-[2.5]" />
                  </button>
                  <span className="font-extrabold font-mono text-xs">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    className="w-4 h-4 flex items-center justify-center hover:bg-emerald-800 rounded"
                  >
                    <Plus className="w-3 h-3 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bill Summary */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-2xs space-y-2 text-xs">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-[11px]">
              Bill Details
            </h4>
            <div className="flex justify-between text-slate-600">
              <span>Item Total</span>
              <span className="font-mono font-bold text-slate-900">₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery Partner Fee</span>
              <span className="font-mono font-bold text-emerald-700">
                {cartTotal > 199 ? 'FREE' : '₹15'}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Handling &amp; Packaging</span>
              <span className="font-mono font-bold text-slate-900">₹2</span>
            </div>
            {selectedTip > 0 && (
              <div className="flex justify-between text-slate-600">
                <span>Delivery Tip</span>
                <span className="font-mono font-bold text-slate-900">₹{selectedTip}</span>
              </div>
            )}
            {totalSavings > 0 && (
              <div className="flex justify-between text-emerald-700 font-bold bg-emerald-50/70 p-2 rounded-xl">
                <span>Your Total Savings</span>
                <span className="font-mono">₹{totalSavings}</span>
              </div>
            )}
            <div className="pt-2 border-t border-slate-100 flex justify-between font-black text-sm text-slate-900">
              <span>To Pay</span>
              <span className="font-mono text-[#0b5c38]">
                ₹{cartTotal + (cartTotal > 199 ? 0 : 15) + 2 + selectedTip}
              </span>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-2xs space-y-3">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-[11px]">
              Payment Method
            </h4>
            
            <div className="flex items-center justify-between p-3 rounded-xl border border-[#0b5c38] bg-emerald-50/50 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-xs">
                    <Banknote className="w-4 h-4 text-[#0b5c38]" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">Cash on Delivery</h5>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">Pay at your doorstep</p>
                  </div>
                </div>
                <CheckCircle2 className="w-5 h-5 text-[#0b5c38] fill-emerald-100" />
            </div>
          </div>

          {/* Cancellation Policy */}
          <div className="text-[10px] text-slate-400 p-2 text-center leading-relaxed">
            Orders cannot be cancelled once packed by the Faridabad hub to avoid food waste.
          </div>
        </div>
      )}

      {/* Checkout Sticky CTA */}
      {cartItems.length > 0 && (
        <div className="p-3 bg-white border-t border-slate-100 shadow-lg shrink-0">
          <button
            onClick={async () => {
              if (!canPlaceOrder) return;
              const response = await fetch(`${API_BASE_URL}/api/users/me`, {
                credentials: 'include'
              });
              if (!response.ok) {
                setCurrentScreen('account');
                return;
              }
              await onCheckout('cod');
              setCurrentScreen('track_order');
            }}
            disabled={!canPlaceOrder}
            className="w-full py-3.5 rounded-2xl bg-[#0b5c38] text-white font-black text-sm shadow-md active:scale-98 transition-all flex items-center justify-between px-5 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:active:scale-100"
          >
            <div className="text-left leading-tight">
              <span className="text-[11px] text-emerald-200 block font-normal">
                {cartCount} Items
              </span>
              <span className="font-mono font-black text-base">
                ₹{cartTotal + (cartTotal > 199 ? 0 : 15) + 2 + selectedTip}
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-bold">
              <span>
                {canPlaceOrder ? 'Place Order' : `Add ₹${amountToUnlock} to unlock`}
              </span>
              {canPlaceOrder && <ArrowRight className="w-4 h-4 stroke-[2.5]" />}
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
