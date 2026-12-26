import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check, ChevronRight, RefreshCw, X } from 'lucide-react';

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
const STATUS_COLORS: Record<OrderStatus, string> = {
  Confirmed: '#0b5c38',
  Packed: '#d97706',
  'On the way': '#2563eb',
  Delivered: '#64748b'
};
const emptyCounts = (): StatusCounts => ({
  Confirmed: 0,
  Packed: 0,
  'On the way': 0,
  Delivered: 0
});
const formatDate = (date: string) => {
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime()) ? date : parsedDate.toLocaleDateString();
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
      setOrders((current) => current.map((order) => order.id === updatedOrder.id ? updatedOrder : order));
      setCounts((current) => ({
        ...current,
        [selectedOrder.status]: Math.max(0, current[selectedOrder.status] - 1),
        [updatedOrder.status]: current[updatedOrder.status] + 1
      }));
      setActiveStatus(updatedOrder.status);
      setSelectedOrder(updatedOrder);
      setNextStatus('');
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
    return `${STATUS_COLORS[status]} ${start}% ${pieOffset}%`;
  });
  const pieBackground = totalOrders ? `conic-gradient(${pieStops.join(', ')})` : '#e2e8f0';
  const statusOrders = activeStatus ? orders.filter((order) => order.status === activeStatus) : [];

  return (
    <div className="w-full space-y-6 text-left">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#0b5c38]">Parchuna operations</p>
          <h1 className="text-2xl font-black font-['Outfit'] mt-1">Orders overview</h1>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-xs text-slate-500">{totalOrders} total orders</p>
          <button onClick={() => void loadDashboard()} disabled={loading} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Refresh dashboard">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          <span className="flex items-center gap-2"><AlertCircle className="w-4 h-4 shrink-0" />{error}</span>
          <button onClick={() => void loadDashboard()} className="text-xs font-bold underline">Retry</button>
        </div>
      )}

      <section aria-label="Orders by status" className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {STATUSES.map((status) => (
          <button key={status} type="button" onClick={() => openStatus(status)} className="min-w-0 bg-white rounded-xl border border-slate-200 p-4 sm:p-5 text-left hover:border-emerald-300 hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-700/20">
            <span className="flex items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-bold text-slate-600">{status}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
            </span>
            <span className="block mt-3 text-2xl sm:text-3xl font-black font-['Outfit']">{loading ? '–' : counts[status]}</span>
            <span className="block mt-1 text-[10px] font-semibold text-slate-400">View orders</span>
          </button>
        ))}
      </section>

      <section className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-black">Order distribution</h2>
              <p className="text-[11px] text-slate-500 mt-1">Current orders by fulfillment status</p>
            </div>
            <span className="text-xs font-bold text-slate-500">{totalOrders} orders</span>
          </div>
          <div className="mt-5 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-36 h-36 shrink-0 rounded-full" style={{ background: pieBackground }} aria-label="Order status pie chart" role="img">
              <div className="absolute inset-5 rounded-full bg-white flex flex-col items-center justify-center">
                <span className="text-2xl font-black font-['Outfit']">{totalOrders}</span>
                <span className="text-[10px] text-slate-500">orders</span>
              </div>
            </div>
            <div className="w-full grid grid-cols-2 gap-x-3 gap-y-2">
              {STATUSES.map((status) => (
                <div key={status} className="flex items-center gap-2 text-[11px] text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: STATUS_COLORS[status] }} />
                  <span className="truncate">{status}</span>
                  <strong className="ml-auto text-slate-900">{counts[status]}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <h2 className="text-sm font-black">Orders by stage</h2>
          <p className="text-[11px] text-slate-500 mt-1">Comparison across fulfillment stages</p>
          <div className="mt-5 h-40 grid grid-cols-4 gap-3 items-end border-b border-slate-200 px-1">
            {STATUSES.map((status) => (
              <div key={status} className="h-full flex flex-col items-center justify-end gap-2">
                <span className="text-[10px] font-bold text-slate-600">{counts[status]}</span>
                <div className="w-full max-w-12 min-h-1 rounded-t-md transition-all" style={{ height: `${Math.max(counts[status] > 0 ? 8 : 2, (counts[status] / maxCount) * 100)}%`, backgroundColor: STATUS_COLORS[status] }} />
                <span className="h-8 text-center text-[9px] leading-tight text-slate-500">{status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-4 sm:px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-black">Recent orders</h2>
            <p className="text-[11px] text-slate-500 mt-1">Select an order to view details and manage status.</p>
          </div>
          <button onClick={() => void loadDashboard()} className="text-xs font-bold text-[#0b5c38] hover:underline">Refresh</button>
        </div>
        {loading ? (
          <div className="p-8 text-center text-xs font-semibold text-slate-500">Loading orders…</div>
        ) : orders.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">No orders yet.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {orders.slice(0, 6).map((order) => (
              <button key={order.id} onClick={() => openOrder(order)} className="w-full px-4 sm:px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50">
                <span className="min-w-0">
                  <span className="block text-xs font-black font-mono truncate">{order.order_id}</span>
                  <span className="block mt-1 text-[10px] text-slate-500">{formatDate(order.date)} · {order.placed_time}</span>
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className="text-[9px] uppercase font-black px-2 py-1 rounded-full" style={{ color: STATUS_COLORS[order.status], backgroundColor: `${STATUS_COLORS[order.status]}18` }}>{order.status}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      {activeStatus && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 flex items-end sm:items-center justify-center sm:p-4" onClick={() => setActiveStatus(null)}>
          <section role="dialog" aria-modal="true" aria-labelledby="orders-modal-title" onClick={(event) => event.stopPropagation()} className="w-full max-w-2xl max-h-[92vh] overflow-hidden bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col">
            <header className="px-4 sm:px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Order status</p>
                <h2 id="orders-modal-title" className="text-lg font-black font-['Outfit']">{activeStatus}</h2>
              </div>
              <button onClick={() => setActiveStatus(null)} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Close orders"><X className="w-4 h-4" /></button>
            </header>
            <div className="flex-1 overflow-y-auto grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="border-b md:border-b-0 md:border-r border-slate-100">
                {statusOrders.length === 0 ? (
                  <p className="p-5 text-xs text-slate-500">No orders in this status.</p>
                ) : statusOrders.map((order) => (
                  <button key={order.id} onClick={() => openOrder(order)} className={`w-full px-4 py-3 border-b border-slate-100 text-left flex items-center justify-between gap-2 ${selectedOrder?.id === order.id ? 'bg-emerald-50' : 'hover:bg-slate-50'}`}>
                    <span className="min-w-0">
                      <span className="block text-xs font-black font-mono truncate">{order.order_id}</span>
                      <span className="block mt-1 text-[10px] text-slate-500">{formatDate(order.date)} · {order.placed_time}</span>
                    </span>
                    <span className="text-xs font-black shrink-0">₹{order.total}</span>
                  </button>
                ))}
              </div>
              <div className="p-4 sm:p-5">
                {!selectedOrder ? (
                  <div className="h-full min-h-36 flex items-center justify-center text-center text-xs text-slate-400">Select an order to view details.</div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">Order</p>
                      <h3 className="text-sm font-black font-mono mt-1">{selectedOrder.order_id}</h3>
                      <p className="text-[11px] text-slate-500 mt-1">{formatDate(selectedOrder.date)} · {selectedOrder.placed_time}</p>
                    </div>
                    <div className="space-y-2 border-y border-slate-100 py-3">
                      {(selectedOrder.items || []).map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex justify-between gap-3 text-xs">
                          <span className="text-slate-600">{item.name} <span className="text-slate-400">× {item.quantity}</span></span>
                          <span className="font-bold shrink-0">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                      <div className="pt-1 flex justify-between text-xs font-black"><span>Total</span><span>₹{selectedOrder.total}</span></div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="next-order-status" className="block text-xs font-bold text-slate-700">Update status</label>
                      <select id="next-order-status" value={nextStatus} onChange={(event) => setNextStatus(event.target.value as NextStatus | '')} className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-xs font-semibold">
                        <option value="">Choose next status</option>
                        {(['Packed', 'On the way', 'Delivered'] as const).map((status) => (
                          <option key={status} value={status} disabled={status !== NEXT_STATUS[selectedOrder.status]}>{status}</option>
                        ))}
                      </select>
                      <p className="text-[10px] text-slate-500">Current: <strong>{selectedOrder.status}</strong>. Statuses must follow the configured order.</p>
                    </div>
                    {saveError && <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-100 rounded-lg p-2.5">{saveError}</p>}
                    {!NEXT_STATUS[selectedOrder.status] && <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-lg p-2.5">This order is complete.</p>}
                    <button disabled={!nextStatus || saving} onClick={() => void handleSaveStatus()} className="w-full h-10 rounded-lg bg-[#0b5c38] text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50">
                      {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                      {saving ? 'Saving…' : 'Save status'}
                    </button>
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
