import React from 'react';
import { CheckCircle2, Navigation, ArrowRight } from 'lucide-react';
import type { Order, Address } from '../types/grocery';

interface CheckoutSuccessModalProps {
  isOpen: boolean;
  order: Order | null;
  address: Address;
  onClose: () => void;
  onTrackOrder: () => void;
}

export const CheckoutSuccessModal: React.FC<CheckoutSuccessModalProps> = ({
  isOpen,
  order,
  address,
  onClose,
  onTrackOrder
}) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 p-6 text-center space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10 stroke-[2.2]" />
        </div>

        <div>
          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Order Confirmed
          </span>
          <h2 className="text-xl font-bold text-slate-900 font-['Outfit'] mt-2">
            Thank you for ordering with Parchuna!
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
            Order <b className="font-mono text-slate-800">{order.id}</b> is being prepared at your local Parchuna hub.
          </p>
        </div>

        {/* Delivery Details Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3.5 text-left text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-500">Delivery To</span>
            <span className="font-bold text-slate-800 truncate max-w-[180px]">{address.locality}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Estimated Arrival</span>
            <span className="font-bold text-emerald-800">{order.eta}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Total Paid</span>
            <span className="font-extrabold text-slate-900 font-mono tabular-nums">₹{order.total}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="space-y-2 pt-1">
          <button
            onClick={() => {
              onClose();
              onTrackOrder();
            }}
            className="w-full py-3 px-4 rounded-xl bg-[#0b5c38] text-white font-bold text-xs hover:bg-[#094b2e] shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Navigation className="w-4 h-4" />
            <span>Track Live Order</span>
            <ArrowRight className="w-4 h-4 stroke-[2]" />
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
