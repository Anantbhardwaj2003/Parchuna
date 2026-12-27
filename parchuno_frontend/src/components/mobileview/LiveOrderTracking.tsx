import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Phone, ChevronDown, Package, AlertCircle, Bike } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

interface ApiOrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface ApiOrder {
  id: number;
  order_id: string;
  date: string;
  placed_time: string;
  status: string;
  subtotal: number;
  delivery_fee: number;
  discount: number;
  total: number;
  items: ApiOrderItem[];
  rider_name: string | null;
  rider_vehicle: string | null;
  rider_phone: string | null;
  eta: string;
  payment_method: string;
  user_id?: number;
}

interface LiveOrderTrackingProps {
  setCurrentScreen: (screen: any) => void;
}

const ORDER_STEPS = [
  { title: 'Confirmed', id: 'Confirmed' },
  { title: 'Packed', id: 'Packed' },
  { title: 'On the way', id: 'On the way' },
  { title: 'Delivered', id: 'Delivered' }
];

const formatOrderDate = (date: string) => {
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime()) ? date : parsedDate.toLocaleDateString();
};

export const LiveOrderTracking: React.FC<LiveOrderTrackingProps> = ({
  setCurrentScreen
}) => {
  // Track expanded state per order ID
  const [expandedOrderIds, setExpandedOrderIds] = useState<Record<number, boolean>>({});
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userId, setUserId] = useState<number | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  const toggleOrderItems = (orderId: number) => {
    setExpandedOrderIds((prev) => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/users/me`, { credentials: 'include' })
      .then(async (response) => {
        if (!active) return;
        if (response.ok) {
          const user = await response.json();
          setUserId(user.user_id);
        } else {
          setUserId(null);
        }
      })
      .catch(() => {
        if (active) setUserId(null);
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!authLoading && !userId) {
      setCurrentScreen('account');
    }
  }, [authLoading, userId, setCurrentScreen]);

  useEffect(() => {
    if (!userId) {
      setOrders([]);
      return;
    }

    let active = true;
    let refreshTimer: number | undefined;
    const fetchOrders = async (showLoader: boolean) => {
      if (showLoader) setLoading(true);
      setError('');
      try {
        const response = await fetch(`${API_BASE_URL}/api/orders/user/${userId}`, {
          credentials: 'include'
        });
        if (!response.ok) {
          throw new Error('Failed to load order details');
        }
        const data: ApiOrder[] = await response.json();
        if (!active) return;
        const nextOrders = Array.isArray(data) ? data : [];
        setOrders(nextOrders);
        if (nextOrders.some((order) => order.status !== 'Delivered')) {
          if (refreshTimer === undefined) {
            refreshTimer = window.setInterval(() => { void fetchOrders(false); }, 5000);
          }
        } else if (refreshTimer !== undefined) {
          window.clearInterval(refreshTimer);
          refreshTimer = undefined;
        }
      } catch (err: any) {
        if (active) setError(err.message || 'Could not load order details');
      } finally {
        if (active && showLoader) setLoading(false);
      }
    };

    void fetchOrders(true);

    return () => {
      active = false;
      if (refreshTimer !== undefined) window.clearInterval(refreshTimer);
    };
  }, [userId]);

  if (authLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-3 border-emerald-200 border-t-[#0b5c38] rounded-full animate-spin" />
      </div>
    );
  }

  if (!userId) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="w-8 h-8 border-3 border-emerald-200 border-t-[#0b5c38] rounded-full animate-spin mb-3" />
        <p className="text-xs font-bold text-slate-500">Loading your order...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-3 border border-rose-100">
          <AlertCircle className="w-7 h-7 text-rose-500" />
        </div>
        <h2 className="text-base font-black text-slate-900 mb-1">Could not load order</h2>
        <p className="text-xs text-slate-500 mb-6">{error}</p>
        <button
          onClick={() => setCurrentScreen('home')}
          className="px-6 py-2.5 bg-[#0b5c38] text-white rounded-xl text-xs font-black"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-3 border border-emerald-100">
          <Package className="w-7 h-7 text-[#0b5c38]" />
        </div>
        <h2 className="text-base font-black text-slate-900 mb-1">No orders placed</h2>
        <p className="text-xs text-slate-500 mb-6 max-w-55 leading-relaxed">
          Once you place an order, you can track its status here.
        </p>
        <button
          onClick={() => setCurrentScreen('home')}
          className="px-6 py-2.5 bg-[#0b5c38] text-white rounded-xl text-xs font-black active:scale-95 transition-transform"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  const getCurrentStep = (status: string) => {
    const normalizedStatus = status === 'Preparing'
      ? 'Packed'
      : status === 'Out for Delivery'
      ? 'On the way'
      : status;
    return ORDER_STEPS.findIndex((step) => step.id === normalizedStatus);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-100/70">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-slate-100 flex items-center justify-between shrink-0 shadow-2xs z-20">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCurrentScreen('home')}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700"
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
              <h3 className="text-xs font-black text-slate-900 font-['Outfit'] leading-none">Order Tracking</h3>
              <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">
                {orders.length} {orders.length === 1 ? 'order' : 'orders'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tracking Body */}
      <div className="flex-1 overflow-y-auto bg-slate-50 p-4 space-y-5 pb-6 scrollbar-none">
        {orders.map((order) => {
          const stepIndex = getCurrentStep(order.status);
          const isExpanded = !!expandedOrderIds[order.id];

          return (
            <section
              key={order.id}
              aria-label={`Order ${order.order_id} details`}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-4"
            >
              {/* Order Header & Status */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-xs font-black text-slate-900 font-mono truncate">{order.order_id}</h3>
                  <p className="text-[10px] text-slate-400 font-medium mt-1">
                    {formatOrderDate(order.date)} • {order.placed_time}
                  </p>
                </div>
                <span className="shrink-0 px-2 py-0.5 rounded-full border text-[9px] font-black bg-emerald-50 text-emerald-800 border-emerald-200 uppercase">
                  {order.status}
                </span>
              </div>

              {/* Progress Stepper */}
              <div className="relative grid grid-cols-4 gap-1" aria-label={`Order progress. Current status: ${order.status}`}>
                <div className="absolute left-[12.5%] right-[12.5%] top-3.5 h-0.5 bg-slate-100" />
                <div
                  className="absolute left-[12.5%] top-3.5 h-0.5 bg-[#0b5c38] transition-all duration-500"
                  style={{ width: `calc(75% * ${Math.max(0, stepIndex) / 3})` }}
                />
                {ORDER_STEPS.map((step, index) => {
                  const isDone = index <= stepIndex;
                  const isActive = index === stepIndex;
                  return (
                    <div key={step.id} className="relative z-10 flex min-w-0 flex-col items-center gap-1.5">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-black ${isDone ? 'bg-[#0b5c38] text-white' : 'bg-white text-slate-300 border-2 border-slate-100'} ${isActive ? 'ring-4 ring-emerald-50 animate-pulse' : ''}`}>
                        {isDone ? <Check className="w-3.5 h-3.5" /> : index + 1}
                      </div>
                      <span className={`text-center text-[8px] leading-tight ${isActive ? 'font-black text-[#0b5c38]' : 'font-semibold text-slate-400'}`}>
                        {step.title}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* ETA & Payment Method */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black tracking-widest text-[#0b5c38] uppercase block mb-0.5">
                    {order.status === 'Delivered' ? 'Status' : 'Arriving In'}
                  </span>
                  <h4 className="text-lg font-black text-slate-900 font-['Outfit'] leading-none">
                    {order.status === 'Delivered' ? 'Delivered' : order.eta}
                  </h4>
                </div>
                <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-lg bg-emerald-50 text-[#0b5c38] border border-emerald-100">
                  {order.payment_method}
                </span>
              </div>

              {/* Rider Info */}
              {order.rider_name && (
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 text-[#0b5c38] flex items-center justify-center">
                      <Bike className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-900">{order.rider_name}</h4>
                      <p className="text-[10px] font-semibold text-slate-500 mt-0.5">
                        {order.rider_vehicle}
                      </p>
                    </div>
                  </div>

                  {order.rider_phone && (
                    <a
                      href={`tel:${order.rider_phone}`}
                      className="w-9 h-9 rounded-full bg-emerald-50 text-[#0b5c38] hover:bg-[#0b5c38] hover:text-white flex items-center justify-center transition-colors shadow-sm"
                      title="Call Courier"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                    </a>
                  )}
                </div>
              )}

              {/* Order Items Accordion */}
              <div className="pt-3 border-t border-slate-100">
                <div
                  onClick={() => toggleOrderItems(order.id)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600">
                      <Package className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      Items Ordered ({order.items?.length || 0})
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-2.5">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-slate-600">
                          {item.name} <span className="text-slate-400">× {item.quantity}</span>
                        </span>
                        <span className="font-mono font-bold text-slate-800 text-xs">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 mt-1 border-t border-dashed border-slate-200 flex justify-between items-center">
                      <span className="text-xs font-black text-slate-900 uppercase tracking-wide">Total Paid</span>
                      <span className="font-mono font-black text-[#0b5c38] text-sm">₹{order.total}</span>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};