import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  Package,
  RefreshCw,
  ShoppingBag,
  Truck,
  X
} from 'lucide-react';

type OrderStatus = 'Confirmed' | 'Packed' | 'On the way' | 'Delivered';
type NextStatus = 'Packed' | 'On the way' | 'Delivered';

interface AdminOrderItem {
  id: string | number;
  name: string;
  price: number;
  quantity: number;
}

interface AdminOrder {
  id: number;
  order_id: string;
  date: string;
  placed_time: string;
  status: OrderStatus;
  subtotal: number;
  delivery_fee: number;
  discount: number;
  total: number;
  items: AdminOrderItem[];
  rider_name: string | null;
  rider_vehicle: string | null;
  rider_phone: string | null;
  eta: string;
  payment_method: string;
  user_id: number | null;
}

type StatusCounts = Record<OrderStatus, number>;

const STATUSES: OrderStatus[] = ['Confirmed', 'Packed', 'On the way', 'Delivered'];
const NEXT_STATUS: Partial<Record<OrderStatus, NextStatus>> = {
  Confirmed: 'Packed',
  Packed: 'On the way',
  'On the way': 'Delivered'
};

// Zepto/Blinkit-inspired high-contrast status palette
const STATUS_THEME: Record<
  OrderStatus,
  { color: string; bg: string; border: string; iconBg: string; dot: string; Icon: React.FC<{ className?: string }> }
> = {
  Confirmed: {
    color: '#0c831f', // Blinkit fresh green
    bg: '#ecfdf3',
    border: '#bbf7d0',
    iconBg: '#dcfce7',
    dot: '#16a34a',
    Icon: ShoppingBag
  },
  Packed: {
    color: '#d97706', // Warm amber
    bg: '#fffbeb',
    border: '#fde68a',
    iconBg: '#fef3c7',
    dot: '#f59e0b',
    Icon: Package
  },
  'On the way': {
    color: '#6d28d9', // Zepto royal violet
    bg: '#f5f3ff',
    border: '#ddd6fe',
    iconBg: '#ede9fe',
    dot: '#7c3aed',
    Icon: Truck
  },
  Delivered: {
    color: '#475569',
    bg: '#f8fafc',
    border: '#e2e8f0',
    iconBg: '#f1f5f9',
    dot: '#64748b',
    Icon: Check
  }
};

const emptyCounts = (): StatusCounts => ({
  Confirmed: 0,
  Packed: 0,
  'On the way': 0,
  Delivered: 0
});

const formatDate = (date: string) => {
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? date
    : parsedDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
};

export const AdminOrderManagement: React.FC = () => {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [counts, setCounts] = useState<StatusCounts>(emptyCounts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeStatus, setActiveStatus] = useState<OrderStatus | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [nextStatus, setNextStatus] = useState<NextStatus | ''>('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [ordersResponse, countsResponse] = await Promise.all([
        fetch('http://localhost:8000/api/admin/orders', { credentials: 'include' }),
        fetch('http://localhost:8000/api/admin/order-status-counts', { credentials: 'include' })
      ]);
      if (ordersResponse.status === 401 || countsResponse.status === 401) {
        window.location.href = '/admin';
        return;
      }
      if (!ordersResponse.ok || !countsResponse.ok) {
        throw new Error('Could not load dashboard data. Try refreshing.');
      }
      const [ordersData, countsData] = await Promise.all([
        ordersResponse.json() as Promise<AdminOrder[]>,
        countsResponse.json() as Promise<StatusCounts>
      ]);
      setOrders(ordersData);
      setCounts({ ...emptyCounts(), ...countsData });
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
  }, []);

  const openStatus = (status: OrderStatus) => {
    setActiveStatus(status);
    setSelectedOrder(null);
    setNextStatus('');
    setSaveError('');
  };

  const openOrder = (order: AdminOrder) => {
    setActiveStatus(order.status);
    setSelectedOrder(order);
    setNextStatus(NEXT_STATUS[order.status] || '');
    setSaveError('');
  };

  const handleSaveStatus = async () => {
    if (!selectedOrder || !nextStatus) return;
    setSaving(true);
    setSaveError('');
    try {
      const response = await fetch(
        `http://localhost:8000/api/admin/orders/${encodeURIComponent(selectedOrder.order_id)}/status`,
        {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ new_status: nextStatus })
        }
      );
      const data = await response.json().catch(() => null);
      if (response.status === 401) {
        window.location.href = '/admin';
        return;
      }
      if (!response.ok) throw new Error(data?.detail || 'Could not update order status.');

      const updatedOrder = data as AdminOrder;
      setOrders((current) => current.map((order) => (order.id === updatedOrder.id ? updatedOrder : order)));
      setCounts((current) => ({
        ...current,
        [selectedOrder.status]: Math.max(0, current[selectedOrder.status] - 1),
        [updatedOrder.status]: current[updatedOrder.status] + 1
      }));
      setActiveStatus(updatedOrder.status);
      setSelectedOrder(updatedOrder);
      setNextStatus(NEXT_STATUS[updatedOrder.status] || '');
    } catch (statusError) {
      setSaveError(statusError instanceof Error ? statusError.message : 'Could not update order status.');
    } finally {
      setSaving(false);
    }
  };

  const totalOrders = STATUSES.reduce((sum, status) => sum + counts[status], 0);
  const maxCount = Math.max(1, ...STATUSES.map((status) => counts[status]));
  let pieOffset = 0;
  const pieStops = STATUSES.map((status) => {
    const start = pieOffset;
    pieOffset += totalOrders ? (counts[status] / totalOrders) * 100 : 0;
    return `${STATUS_THEME[status].color} ${start}% ${pieOffset}%`;
  });
  const pieBackground = totalOrders ? `conic-gradient(${pieStops.join(', ')})` : '#f1f5f9';
  const statusOrders = activeStatus ? orders.filter((order) => order.status === activeStatus) : [];

  return (
    <div className="w-full space-y-5 text-left font-sans text-slate-900">
      {/* Header Bar - Quick-Commerce Live Ops Style */}
      <header className="flex flex-wrap items-center justify-between gap-4 bg-white px-5 sm:px-6 py-4 rounded-2xl border border-slate-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0c831f] to-[#0b5c38] flex items-center justify-center text-white shadow-sm shadow-emerald-900/20">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">   
            </div>
            <h1 className="text-xl sm:text-2xl font-black font-['Outfit'] tracking-tight text-slate-900 mt-0.5">
              Orders Overview
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-right">
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Total Orders</p>
            <p className="text-sm font-black font-['Outfit'] text-slate-900 leading-none mt-0.5">{totalOrders}</p>
          </div>
          <button
            onClick={() => void loadDashboard()}
            disabled={loading}
            className="h-10 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-xs font-bold flex items-center gap-2 transition-all shadow-sm disabled:opacity-60 cursor-pointer"
            aria-label="Refresh dashboard"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-3.5 text-sm font-medium text-rose-800 shadow-sm"
        >
          <span className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            {error}
          </span>
          <button
            onClick={() => void loadDashboard()}
            className="text-xs font-extrabold px-3 py-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition-colors cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Status KPI Cards */}
      <section aria-label="Orders by status" className="grid grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {STATUSES.map((status) => {
          const theme = STATUS_THEME[status];
          const Icon = theme.Icon;
          return (
            <button
              key={status}
              type="button"
              onClick={() => openStatus(status)}
              className="group relative min-w-0 bg-white rounded-2xl border border-slate-200/80 p-5 text-left shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_28px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                  style={{ backgroundColor: theme.iconBg, color: theme.color }}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-slate-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </div>

              <div className="mt-3.5">
                <span className="block text-3xl sm:text-4xl font-black font-['Outfit'] tracking-tight text-slate-900">
                  {loading ? '–' : counts[status]}
                </span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-slate-600">{status}</span>
                  <span
                    className="text-[10px] font-extrabold px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: theme.bg, color: theme.color }}
                  >
                    View
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Analytics Row */}
      <section className="grid lg:grid-cols-2 gap-4 sm:gap-5">
        {/* Donut Distribution */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-black font-['Outfit'] text-slate-900">Order distribution</h2>
              <p className="text-xs text-slate-500 mt-0.5">Live breakdown by fulfillment stage</p>
            </div>
            <span className="text-[11px] font-extrabold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
              {totalOrders} total
            </span>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row items-center gap-6">
            <div
              className="relative w-36 h-36 shrink-0 rounded-full shadow-inner transition-all duration-500"
              style={{ background: pieBackground }}
              aria-label="Order status pie chart"
              role="img"
            >
              <div className="absolute inset-5 rounded-full bg-white shadow-sm flex flex-col items-center justify-center">
                <span className="text-2xl font-black font-['Outfit'] text-slate-900">{totalOrders}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">orders</span>
              </div>
            </div>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {STATUSES.map((status) => {
                const theme = STATUS_THEME[status];
                const pct = totalOrders ? Math.round((counts[status] / totalOrders) * 100) : 0;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => openStatus(status)}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50/80 hover:bg-slate-100 border border-slate-100 transition-colors text-left cursor-pointer"
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: theme.color }} />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold text-slate-700 truncate">{status}</span>
                      <span className="block text-[10px] font-semibold text-slate-400">{pct}% share</span>
                    </div>
                    <strong className="text-sm font-black font-['Outfit'] text-slate-900">{counts[status]}</strong>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bar Stage Comparison */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <div>
            <h2 className="text-base font-black font-['Outfit'] text-slate-900">Orders by stage</h2>
            <p className="text-xs text-slate-500 mt-0.5">Active volume across each fulfillment step</p>
          </div>
          <div className="mt-5 h-44 grid grid-cols-4 gap-4 items-end border-b border-slate-100 pb-2 px-1">
            {STATUSES.map((status) => {
              const theme = STATUS_THEME[status];
              return (
                <div key={status} className="h-full flex flex-col items-center justify-end gap-2 group">
                  <span className="text-xs font-black font-['Outfit'] text-slate-700 transition-transform group-hover:-translate-y-0.5">
                    {counts[status]}
                  </span>
                  <div
                    className="w-full max-w-14 min-h-1.5 rounded-t-xl transition-all duration-500 group-hover:brightness-95"
                    style={{
                      height: `${Math.max(counts[status] > 0 ? 10 : 3, (counts[status] / maxCount) * 100)}%`,
                      backgroundColor: theme.color
                    }}
                  />
                  <span className="h-8 flex items-start text-center text-[10px] font-bold leading-tight text-slate-500">
                    {status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Orders Feed */}
      <section className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-black font-['Outfit'] text-slate-900">Recent orders</h2>
            <p className="text-xs text-slate-500 mt-0.5">Tap any order to inspect items and update status</p>
          </div>
          <button
            onClick={() => void loadDashboard()}
            className="text-xs font-extrabold text-[#0c831f] bg-[#ecfdf3] hover:bg-[#dcfce7] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
          >
            Sync
          </button>
        </div>

        {loading ? (
          <div className="p-10 text-center text-xs font-bold text-slate-400 flex flex-col items-center gap-2">
            <RefreshCw className="w-5 h-5 animate-spin text-[#0c831f]" />
            Loading live orders…
          </div>
        ) : orders.length === 0 ? (
          <div className="p-10 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-slate-700">No orders yet</p>
            <p className="text-xs text-slate-400 mt-1">New orders will appear here in real time.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {orders.slice(0, 6).map((order) => {
              const theme = STATUS_THEME[order.status];
              return (
                <button
                  key={order.id}
                  onClick={() => openOrder(order)}
                  className="w-full px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#f8fafc] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: theme.iconBg, color: theme.color }}
                    >
                      <theme.Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black font-mono text-slate-900 truncate">{order.order_id}</span>
                        <span className="hidden sm:inline text-xs font-extrabold text-slate-700">· ₹{order.total}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] font-medium text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {formatDate(order.date)} · {order.placed_time}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span>{(order.items || []).length} items</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="sm:hidden text-xs font-black text-slate-900">₹{order.total}</span>
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full border"
                      style={{ color: theme.color, backgroundColor: theme.bg, borderColor: theme.border }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: theme.dot }} />
                      {order.status}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Order Status Modal / Quick-Commerce Drawer */}
      {activeStatus && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setActiveStatus(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="orders-modal-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-hidden bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col border border-slate-200/80"
          >
            {/* Modal Header */}
            <header className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-white">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: STATUS_THEME[activeStatus].iconBg,
                    color: STATUS_THEME[activeStatus].color
                  }}
                >
                  {React.createElement(STATUS_THEME[activeStatus].Icon, { className: 'w-5 h-5' })}
                </div>
                <div>
                  <p className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">Fulfillment Stage</p>
                  <h2 id="orders-modal-title" className="text-lg font-black font-['Outfit'] text-slate-900">
                    {activeStatus}{' '}
                    <span className="text-sm font-bold text-slate-400 ml-1">({statusOrders.length})</span>
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setActiveStatus(null)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                aria-label="Close orders"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto grid md:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] bg-[#f8fafc]">
              {/* Left Order List */}
              <div className="border-b md:border-b-0 md:border-r border-slate-200/70 bg-white overflow-y-auto max-h-60 md:max-h-none">
                {statusOrders.length === 0 ? (
                  <p className="p-6 text-xs font-medium text-slate-400 text-center">No orders in this status.</p>
                ) : (
                  statusOrders.map((order) => {
                    const isSelected = selectedOrder?.id === order.id;
                    return (
                      <button
                        key={order.id}
                        onClick={() => openOrder(order)}
                        className={`w-full px-5 py-3.5 border-b border-slate-100 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#ecfdf3] border-l-4 border-l-[#0c831f]'
                            : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="block text-xs font-black font-mono text-slate-900 truncate">
                            {order.order_id}
                          </span>
                          <span className="block mt-1 text-[10px] font-semibold text-slate-500">
                            {formatDate(order.date)} · {order.placed_time}
                          </span>
                        </div>
                        <span className="text-xs font-black font-['Outfit'] text-slate-900 bg-slate-100 px-2 py-1 rounded-lg shrink-0">
                          ₹{order.total}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>

              {/* Right Order Detail Panel */}
              <div className="p-5 sm:p-6">
                {!selectedOrder ? (
                  <div className="h-full min-h-48 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/70 flex items-center justify-center text-slate-300 mb-3 shadow-sm">
                      <Package className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-slate-500">Select an order from the list</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">View items, bill summary, and advance status</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Order Summary Card */}
                    <div className="bg-white rounded-2xl border border-slate-200/70 p-4 shadow-sm">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Order ID</p>
                          <h3 className="text-base font-black font-mono text-slate-900 mt-0.5">
                            {selectedOrder.order_id}
                          </h3>
                          <p className="text-[11px] font-medium text-slate-500 mt-1">
                            {formatDate(selectedOrder.date)} · {selectedOrder.placed_time}
                          </p>
                        </div>
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-1 rounded-full border"
                          style={{
                            color: STATUS_THEME[selectedOrder.status].color,
                            backgroundColor: STATUS_THEME[selectedOrder.status].bg,
                            borderColor: STATUS_THEME[selectedOrder.status].border
                          }}
                        >
                          {selectedOrder.status}
                        </span>
                      </div>

                      {selectedOrder.payment_method && (
                        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] font-bold text-slate-600">
                          <CreditCard className="w-3.5 h-3.5 text-slate-400" />
                          <span>Payment: {selectedOrder.payment_method}</span>
                        </div>
                      )}
                    </div>

                    {/* Items Bill Card */}
                    <div className="bg-white rounded-2xl border border-slate-200/70 p-4 shadow-sm space-y-2.5">
                      <p className="text-[10px] text-slate-400 uppercase font-extrabold tracking-wider">Bill Details</p>
                      <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                        {(selectedOrder.items || []).map((item, index) => (
                          <div key={`${item.id}-${index}`} className="flex justify-between gap-3 text-xs">
                            <span className="text-slate-700 font-medium">
                              {item.name}{' '}
                              <span className="text-slate-400 font-bold">× {item.quantity}</span>
                            </span>
                            <span className="font-bold text-slate-900 shrink-0">₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2.5 border-t border-dashed border-slate-200 flex justify-between text-sm font-black font-['Outfit'] text-slate-900">
                        <span>Grand Total</span>
                        <span>₹{selectedOrder.total}</span>
                      </div>
                    </div>

                    {/* Status Update Controls */}
                    <div className="bg-white rounded-2xl border border-slate-200/70 p-4 shadow-sm space-y-3">
                      <div>
                        <label
                          htmlFor="next-order-status"
                          className="block text-xs font-extrabold text-slate-800 mb-1.5"
                        >
                          Advance fulfillment status
                        </label>
                        <select
                          id="next-order-status"
                          value={nextStatus}
                          onChange={(event) => setNextStatus(event.target.value as NextStatus | '')}
                          className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0c831f]/20 focus:border-[#0c831f] transition-all"
                        >
                          <option value="">Choose next status</option>
                          {(['Packed', 'On the way', 'Delivered'] as const).map((status) => (
                            <option key={status} value={status} disabled={status !== NEXT_STATUS[selectedOrder.status]}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <p className="text-[10px] font-medium text-slate-400 mt-1.5">
                          Current: <strong className="text-slate-700">{selectedOrder.status}</strong> · Follows strict stage order.
                        </p>
                      </div>

                      {saveError && (
                        <p
                          role="alert"
                          className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3"
                        >
                          {saveError}
                        </p>
                      )}

                      {!NEXT_STATUS[selectedOrder.status] && (
                        <p className="text-xs font-bold text-[#0c831f] bg-[#ecfdf3] border border-[#bbf7d0] rounded-xl p-3 flex items-center gap-2">
                          <Check className="w-4 h-4" />
                          This order has been delivered and completed.
                        </p>
                      )}

                      <button
                        disabled={!nextStatus || saving}
                        onClick={() => void handleSaveStatus()}
                        className="w-full h-11 rounded-xl bg-[#0c831f] hover:bg-[#0b5c38] active:scale-[0.99] text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm shadow-emerald-900/15 transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                        {saving ? 'Updating status…' : `Save status${nextStatus ? ` → ${nextStatus}` : ''}`}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};