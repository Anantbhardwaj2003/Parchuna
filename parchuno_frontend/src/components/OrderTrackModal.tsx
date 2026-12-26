import React, { useState } from 'react';
import { X, Check, Phone, MessageSquare, Navigation, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import type { Order } from '../types/grocery';

interface OrderTrackModalProps {
  isOpen: boolean;
  order: Order | null;
  onClose: () => void;
}

export const OrderTrackModal: React.FC<OrderTrackModalProps> = ({ isOpen, order, onClose }) => {
  const [showItemDetails, setShowItemDetails] = useState(false);
  const [copiedStatus, setCopiedStatus] = useState(false);

  if (!isOpen || !order) return null;

  const timelineSteps = [
    { label: 'Confirmed', time: '10:04 AM', completed: true },
    { label: 'Preparing', time: '10:46 AM', completed: true },
    { label: 'Out for Delivery', time: '11:15 AM', completed: true, active: true },
    { label: 'Delivered', time: 'Expected 11:45 AM', completed: false }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 px-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <Navigation className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 font-['Outfit']">Track Order</h2>
              <span className="text-xs text-slate-400">Real-time GPS status</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable container */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Order Info Bar */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-extrabold text-slate-900 font-mono tracking-tight">
                  Order {order.id}
                </h3>
                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  Live
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Placed on {order.date} • {order.placedTime}
              </p>
            </div>

            <div className="text-right">
              <span className="text-[11px] font-semibold text-slate-400 block">Est. Delivery</span>
              <span className="text-sm font-extrabold text-emerald-800 font-mono">
                {order.eta}
              </span>
            </div>
          </div>

          {/* Timeline Steps (matching mobile screen in design) */}
          <div className="bg-slate-50/70 border border-slate-100 p-4 rounded-2xl">
            <div className="flex items-center justify-between relative">
              {/* Connecting progress line */}
              <div className="absolute top-3.5 left-4 right-4 h-0.5 bg-slate-200 z-0">
                <div className="h-full bg-emerald-600 w-2/3 transition-all duration-500" />
              </div>

              {timelineSteps.map((step, idx) => (
                <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step.active
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-100 shadow-xs'
                        : step.completed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border-2 border-slate-300 text-slate-400'
                    }`}
                  >
                    {step.completed ? <Check className="w-3.5 h-3.5 stroke-3" /> : idx + 1}
                  </div>
                  <span
                    className={`text-[11px] font-bold mt-2 whitespace-nowrap ${
                      step.active || step.completed ? 'text-slate-800' : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {step.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Simulated Map Visual (matching green route map with bike and pins) */}
          <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#edf5ea] shadow-inner flex items-center justify-center">
            {/* Map styling */}
            <svg className="w-full h-full" viewBox="0 0 400 220" fill="none">
              {/* Park green zones */}
              <rect x="20" y="20" width="80" height="60" rx="8" fill="#d4e8ce" />
              <rect x="280" y="130" width="100" height="70" rx="8" fill="#d4e8ce" />

              {/* Roads */}
              <path d="M-10 100 L420 100" stroke="#ffffff" strokeWidth="16" />
              <path d="M120 -10 L120 230" stroke="#ffffff" strokeWidth="16" />
              <path d="M260 -10 L260 230" stroke="#ffffff" strokeWidth="16" />
              <path d="M-10 180 L420 180" stroke="#ffffff" strokeWidth="12" />

              {/* Road markings */}
              <path d="M-10 100 L420 100" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="8 8" />
              <path d="M120 -10 L120 230" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="8 8" />
              <path d="M260 -10 L260 230" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="8 8" />

              {/* Delivery Route Path (dotted green) */}
              <path
                d="M 60 100 L 120 100 L 120 150 L 220 150 L 260 150 L 260 80 L 330 80"
                stroke="#15803d"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="6 4"
                fill="none"
              />

              {/* Origin Store Pin */}
              <g transform="translate(50, 85)">
                <circle cx="10" cy="15" r="8" fill="#166534" />
                <circle cx="10" cy="15" r="4" fill="#ffffff" />
              </g>

              {/* Live Scooter Courier Marker */}
              <g transform="translate(190, 130)">
                <circle cx="20" cy="20" r="18" fill="#15803d" fillOpacity="0.2" className="animate-ping" />
                <circle cx="20" cy="20" r="14" fill="#15803d" />
                <circle cx="20" cy="20" r="11" fill="#ffffff" />
                <path d="M16 23 L24 23 L22 17 L18 17 Z" fill="#15803d" />
                <circle cx="18" cy="23" r="2" fill="#0f172a" />
                <circle cx="22" cy="23" r="2" fill="#0f172a" />
              </g>

              {/* Destination Home Pin */}
              <g transform="translate(320, 55)">
                <path
                  d="M12 0 C5.37 0 0 5.37 0 12 C0 21 12 32 12 32 C12 32 24 21 24 12 C24 5.37 18.63 0 12 0 Z"
                  fill="#ef4444"
                />
                <circle cx="12" cy="12" r="5" fill="#ffffff" />
              </g>
            </svg>

            {/* Floating Live badge on map */}
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-700 shadow-xs border border-slate-200/60 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Courier is 1.2 km away • Greater Faridabad</span>
            </div>
          </div>

          {/* Rider Profile Card (matching design) */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-emerald-700 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                {order.riderName[0]}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{order.riderName}</h4>
                <p className="text-xs text-slate-400 font-mono">{order.riderVehicle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${order.riderPhone}`}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-emerald-800 hover:bg-emerald-50 flex items-center justify-center transition-colors shadow-2xs"
                title="Call Rider"
              >
                <Phone className="w-4 h-4 stroke-2" />
              </a>
              <button
                onClick={() => {
                  setCopiedStatus(true);
                  setTimeout(() => setCopiedStatus(false), 3000);
                }}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-emerald-800 hover:bg-emerald-50 flex items-center justify-center transition-colors shadow-2xs"
                title="Send Message"
              >
                <MessageSquare className="w-4 h-4 stroke-2" />
              </button>
            </div>
          </div>

          {copiedStatus && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3 py-2 rounded-xl text-center">
              Rider message sent: "I am near your location with your Parchuno order."
            </div>
          )}

          {/* Item details toggle */}
          <div className="border border-slate-100 rounded-2xl overflow-hidden">
            <button
              onClick={() => setShowItemDetails(!showItemDetails)}
              className="w-full p-3.5 bg-white hover:bg-slate-50 flex items-center justify-between text-xs font-bold text-slate-800 transition-colors"
            >
              <span>Items in this order ({order.items.reduce((s, i) => s + i.quantity, 0)})</span>
              {showItemDetails ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </button>

            {showItemDetails && (
              <div className="p-3.5 bg-slate-50/60 border-t border-slate-100 space-y-2 text-xs">
                {order.items.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-50 rounded-md border border-slate-100 flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-slate-800 font-medium">
                        {item.product.name} ({item.product.weight}) × {item.quantity}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums font-bold text-slate-900">
                      ₹{item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900">
                  <span>Total Paid</span>
                  <span className="font-mono tabular-nums text-emerald-800">₹{order.total}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Contactless doorstep drop enabled</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#0b5c38] text-white text-xs font-semibold hover:bg-[#094b2e] transition-colors"
          >
            Close Tracker
          </button>
        </div>
      </div>
    </div>
  );
};