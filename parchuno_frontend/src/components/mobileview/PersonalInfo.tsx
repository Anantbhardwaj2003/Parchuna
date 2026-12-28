import React, { useState, useEffect } from 'react';
import { 
  X,
  MapPin, 
  ChevronRight,
  AlertCircle,
  Eye,
  EyeOff,
  Home,
  Building2,
  Package
} from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

interface UserOrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface UserOrder {
  id: number;
  order_id: string;
  date: string;
  placed_time: string;
  status: string;
  total: number;
  items: UserOrderItem[];
  payment_method: string;
}

export interface UserProfile {
  user_id?: number;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string | null;
  address_line: string;
  address_mode: string;
}

interface PersonalInfoProps {
  onClose: () => void;
  onOpenAddressModal?: () => void; // Optional to prevent breaking parent if passed
  onLogout?: () => void;
}

const formatOrderDate = (date: string) => {
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime()) ? date : parsedDate.toLocaleDateString();
};

export const PersonalInfo: React.FC<PersonalInfoProps> = ({
  onClose,
  onOpenAddressModal,
  onLogout
}) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orders, setOrders] = useState<UserOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
    address_line: '',
    address_mode: 'Home'
  });

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/users/me`, { credentials: 'include' })
      .then(async (response) => {
        if (active && response.ok) setUser(await response.json());
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user?.user_id) {
      setOrders([]);
      setOrdersError('');
      return;
    }

    const fetchUserOrders = async () => {
      setOrdersLoading(true);
      setOrdersError('');
      try {
        const response = await fetch(`${API_BASE_URL}/api/orders/user/${user.user_id}`, {
          credentials: 'include'
        });
        if (!response.ok) {
          throw new Error('Failed to load orders');
        }
        const data = await response.json();
        setOrders(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setOrdersError(err.message || 'Could not load orders');
        setOrders([]);
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchUserOrders();
  }, [user?.user_id]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (
      !isLoginMode &&
      !/^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/.test(formData.address_line)
    ) {
      setError('Use only letters, numbers, and single spaces in the delivery address.');
      return;
    }

    setLoading(true);
    
    const endpoint = isLoginMode ? '/login' : '/register';
    const payload = isLoginMode 
      ? { email: formData.email, password: formData.password }
      : formData;

    try {
      const response = await fetch(`${API_BASE_URL}/api/users${endpoint}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.detail || `Failed to ${isLoginMode ? 'login' : 'register'}`);
      }
      
      setUser(data);
      window.dispatchEvent(new Event('auth_change'));
      setShowAuthModal(false);
      
      if (!isLoginMode) {
        setFormData({
          first_name: '', last_name: '', email: '', phone: '', password: '',
          address_line: '', address_mode: 'Home'
        });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/api/users/logout`, {
        method: 'POST',
        credentials: 'include'
      });
    } catch {
      // Clear local account state even if the server is temporarily unreachable.
    }
    setUser(null);
    setOrders([]);
    setOrdersError('');
    onLogout?.();
    window.dispatchEvent(new Event('auth_change'));
  };

  const initials = user ? `${user.first_name[0] || ''}${user.last_name[0] || ''}`.toUpperCase() : 'G';

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-slate-100/70 p-3.5 space-y-3.5 relative">
      
      {/* Auth Modal Overlay */}
      {showAuthModal && (
        <div className="absolute inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-t-4xl sm:rounded-[28px] w-full max-w-sm shadow-2xl relative max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-300">
            {/* Draggable indicator for mobile */}
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-4 mb-2 sm:hidden shrink-0" />
            
            <button onClick={() => setShowAuthModal(false)} className="absolute top-5 right-5 p-2 bg-slate-50 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors z-10">
              <X className="w-4 h-4" />
            </button>
            
            <div className="px-6 pt-4 pb-2 shrink-0">
              <img
                src="/logo.png"
                alt="Parchuna"
                className="w-12 h-12 rounded-2xl bg-white object-contain mb-4 border border-slate-100 shadow-sm"
              />
              <h2 className="text-[24px] font-black text-slate-900 font-['Outfit'] tracking-tight leading-none mb-2">
                {isLoginMode ? "Welcome back" : "Join Parchuna"}
              </h2>
              <p className="text-[13px] text-slate-500 font-medium">
                {isLoginMode ? "Login to access your saved addresses & orders." : "Sign up for 20-minute grocery deliveries."}
              </p>
            </div>
            
            <div className="px-6 overflow-y-auto overflow-x-hidden flex-1 pb-8 scrollbar-none">
              {/* Toggle Tabs */}
              <div className="relative flex bg-slate-100 p-1.5 rounded-2xl mt-4 mb-6">
                <button 
                  type="button"
                  onClick={() => setIsLoginMode(true)}
                  className={`relative z-10 flex-1 py-2.5 text-[13px] font-bold rounded-xl transition-all duration-300 ${isLoginMode ? 'text-slate-900 shadow-sm' : 'text-slate-500'}`}
                >
                  Login
                </button>
                <button 
                  type="button"
                  onClick={() => setIsLoginMode(false)}
                  className={`relative z-10 flex-1 py-2.5 text-[13px] font-bold rounded-xl transition-all duration-300 ${!isLoginMode ? 'text-slate-900 shadow-sm' : 'text-slate-500'}`}
                >
                  Sign Up
                </button>
                {/* Sliding Background Indicator */}
                <div 
                  className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-transform duration-300 ease-out ${isLoginMode ? 'translate-x-0 left-1.5' : 'translate-x-full left-1.5'}`}
                />
              </div>

              {error && (
                <div className="p-3 mb-5 text-[12px] font-bold text-rose-700 bg-rose-50 border border-rose-100/60 rounded-[14px] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              
              <form onSubmit={handleAuth} className="space-y-3.5">
                {!isLoginMode && (
                  <div className="flex gap-3">
                    <input
                      required
                      id="firstName"
                      autoComplete="given-name"
                      pattern="[A-Za-z]+( [A-Za-z]+)*"
                      title="Use letters with single spaces between words."
                      placeholder="First Name"
                      className="block px-4 py-3.5 w-1/2 text-[14px] text-slate-900 bg-slate-50 rounded-2xl border border-slate-200/60 focus:outline-none focus:ring-2 focus:ring-[#0b5c38]/20 focus:border-[#0b5c38]/40 transition-all font-semibold placeholder:text-slate-400 placeholder:font-medium"
                      value={formData.first_name}
                      onChange={event => {
                        const firstName = event.target.value;
                        if (/^[A-Za-z]*(?: [A-Za-z]*)*$/.test(firstName)) {
                          setFormData({ ...formData, first_name: firstName });
                        }
                      }}
                    />
                    <input
                      required
                      id="lastName"
                      autoComplete="family-name"
                      pattern="[A-Za-z]+( [A-Za-z]+)*"
                      title="Use letters with single spaces between words."
                      placeholder="Last Name"
                      className="block px-4 py-3.5 w-1/2 text-[14px] text-slate-900 bg-slate-50 rounded-2xl border border-slate-200/60 focus:outline-none focus:ring-2 focus:ring-[#0b5c38]/20 focus:border-[#0b5c38]/40 transition-all font-semibold placeholder:text-slate-400 placeholder:font-medium"
                      value={formData.last_name}
                      onChange={event => {
                        const lastName = event.target.value;
                        if (/^[A-Za-z]*(?: [A-Za-z]*)*$/.test(lastName)) {
                          setFormData({ ...formData, last_name: lastName });
                        }
                      }}
                    />
                  </div>
                )}
                
                <input required id="email" type="email" autoComplete="email" placeholder="Email Address" className="block px-4 py-3.5 w-full text-[14px] text-slate-900 bg-slate-50 rounded-2xl border border-slate-200/60 focus:outline-none focus:ring-2 focus:ring-[#0b5c38]/20 focus:border-[#0b5c38]/40 transition-all font-semibold placeholder:text-slate-400 placeholder:font-medium" value={formData.email} onChange={event => {
                  const email = event.target.value;
                  if (!/\s/.test(email)) setFormData({ ...formData, email });
                }} />

                {!isLoginMode && (
                  <input
                    required
                    id="phoneNumber"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    pattern="[0-9]{10}"
                    minLength={10}
                    maxLength={10}
                    title="Enter exactly 10 digits."
                    placeholder="Phone Number"
                    className="block px-4 py-3.5 w-full text-[14px] text-slate-900 bg-slate-50 rounded-2xl border border-slate-200/60 focus:outline-none focus:ring-2 focus:ring-[#0b5c38]/20 focus:border-[#0b5c38]/40 transition-all font-semibold placeholder:text-slate-400 placeholder:font-medium"
                    value={formData.phone}
                    onChange={event => {
                      const phoneNumber = event.target.value;
                      if (/^[0-9]{0,10}$/.test(phoneNumber)) {
                        setFormData({ ...formData, phone: phoneNumber });
                      }
                    }}
                  />
                )}
                
                <div className="relative">
                  <input
                    required
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    className="block px-4 py-3.5 pr-12 w-full text-[14px] text-slate-900 bg-slate-50 rounded-2xl border border-slate-200/60 focus:outline-none focus:ring-2 focus:ring-[#0b5c38]/20 focus:border-[#0b5c38]/40 transition-all font-semibold placeholder:text-slate-400 placeholder:font-medium tracking-wide"
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(current => !current)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-500 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                
                {!isLoginMode && (
                  <div className="pt-2 space-y-3.5">
                    <textarea
                      required
                      id="address"
                      autoComplete="street-address"
                      title="Use only letters, numbers, and single spaces between words."
                      placeholder="Delivery Address (e.g. Tower C Flat 402)"
                      className="block px-4 py-3.5 w-full text-[14px] text-slate-900 bg-slate-50 rounded-2xl border border-slate-200/60 focus:outline-none focus:ring-2 focus:ring-[#0b5c38]/20 focus:border-[#0b5c38]/40 transition-all resize-none h-22 font-semibold placeholder:text-slate-400 placeholder:font-medium"
                      value={formData.address_line}
                      onChange={event => {
                        const address = event.target.value;
                        if (/^[A-Za-z0-9]*(?: [A-Za-z0-9]*)*$/.test(address)) {
                          setFormData({ ...formData, address_line: address });
                        }
                      }}
                    />
                    
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wider">Save As</p>
                      <div className="flex gap-2.5">
                        {['Home', 'Office', 'Others'].map(mode => (
                          <button type="button" key={mode} onClick={() => setFormData({...formData, address_mode: mode})} className={`flex-1 py-2.5 text-[12px] font-bold rounded-[14px] border transition-all duration-200 flex flex-col items-center justify-center gap-1.5 ${formData.address_mode === mode ? 'bg-emerald-50 border-[#0b5c38]/30 text-[#0b5c38]' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 hover:border-slate-300'}`}>
                            {mode === 'Home' ? <Home className="w-4 h-4" /> : mode === 'Office' ? <Building2 className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <button disabled={loading} type="submit" className="w-full py-4 bg-[#0b5c38] hover:bg-[#094d2f] text-white font-bold text-[15px] rounded-2xl active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(11,92,56,0.2)]">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Please wait...
                      </span>
                    ) : (isLoginMode ? 'Continue to Login' : 'Create Account')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Parchuna"
            className="w-8 h-8 rounded-lg bg-white border border-slate-100 object-contain shadow-xs"
          />
          <div>
            <h3 className="text-base font-black text-slate-900 font-['Outfit'] leading-none">Parchuna</h3>
            <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">My Account &amp; Profile</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Account Body */}
      <div className="flex-1 overflow-y-auto space-y-3.5 pb-4 scrollbar-none">
        {/* User Profile Card */}
        <div 
          onClick={() => !user && setShowAuthModal(true)}
          className={`bg-white rounded-2xl border border-slate-100 p-4 flex items-center gap-3.5 shadow-2xs transition-all ${!user ? 'cursor-pointer hover:border-emerald-300 hover:shadow-sm' : ''}`}
        >
          <div className="w-14 h-14 rounded-2xl bg-linear-to-tr from-[#0b5c38] to-emerald-600 text-white flex items-center justify-center font-black text-lg shadow-sm">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-black text-slate-900">
              {user ? `${user.first_name} ${user.last_name}` : 'Guest User'}
            </h4>
            <p className="text-xs text-slate-400 truncate">
              {user ? user.email : 'Tap to Login or Sign up'}
            </p>
          </div>
          {user && (
            <button 
              onClick={(e) => { e.stopPropagation(); handleLogout(); }} 
              className="text-[10px] font-bold text-rose-600 px-2.5 py-1.5 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
            >
              Logout
            </button>
          )}
        </div>

        {/* Saved Address */}
        <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-100 shadow-2xs text-xs font-semibold">
          <div 
            onClick={() => {
              if (!user) {
                setShowAuthModal(true);
              } else if (onOpenAddressModal) {
                onOpenAddressModal();
              }
            }}
            className="w-full p-3.5 flex items-start justify-between text-left cursor-pointer hover:bg-slate-50 transition-colors rounded-2xl"
          >
            <div className="flex items-start gap-2.5 text-slate-800 w-full">
              <MapPin className="w-4 h-4 text-[#0b5c38] mt-0.5 shrink-0" />
              <div className="flex-1">
                <span className="font-bold block">
                  {user ? `${user.address_mode} Address` : 'No Saved Address'}
                </span>
                <span className="text-[10px] text-slate-500 font-medium leading-snug line-clamp-2 mt-0.5 pr-2">
                  {user ? user.address_line : 'Please login to add your delivery address'}
                </span>
              </div>
              {user && (
                <ChevronRight className="w-4 h-4 text-slate-300 self-center shrink-0" />
              )}
            </div>
          </div>
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-2xs overflow-hidden">
          <div className="w-full px-3.5 py-3 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-[#0b5c38]" />
              <span className="text-xs font-bold text-slate-900">Orders</span>
            </div>
            {user && !ordersLoading && orders.length > 0 && (
              <span className="text-[10px] font-bold text-[#0b5c38] bg-emerald-50 px-2 py-0.5 rounded-full">
                {orders.length}
              </span>
            )}
          </div>

          {!user ? (
            <button
              onClick={() => setShowAuthModal(true)}
              className="w-full p-5 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                <Package className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-xs font-bold text-slate-700">No orders placed</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Tap to login and view your orders</p>
            </button>
          ) : ordersLoading ? (
            <div className="p-6 flex items-center justify-center gap-2 text-xs text-slate-500 font-semibold">
              <div className="w-4 h-4 border-2 border-emerald-200 border-t-[#0b5c38] rounded-full animate-spin" />
              <span>Loading orders...</span>
            </div>
          ) : ordersError ? (
            <div className="p-5 flex flex-col items-center justify-center text-center">
              <AlertCircle className="w-5 h-5 text-rose-400 mb-1.5" />
              <p className="text-xs font-bold text-slate-700">No orders loaded</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{ordersError}</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-6 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-2">
                <Package className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-xs font-bold text-slate-700">No orders placed</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Orders you place will appear here.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {orders.map((order) => (
                <div key={order.id} className="p-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-black text-slate-900 font-mono">{order.order_id}</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                        {formatOrderDate(order.date)} • {order.placed_time}
                      </p>
                    </div>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide ${
                      order.status === 'Delivered'
                        ? 'bg-emerald-50 text-[#0b5c38] border border-emerald-200'
                        : order.status === 'Out for Delivery'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  {Array.isArray(order.items) && order.items.length > 0 && (
                    <p className="text-[11px] text-slate-600 font-medium leading-snug">
                      {order.items.map((item) => `${item.name} × ${item.quantity}`).join(', ')}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      {order.payment_method}
                    </span>
                    <span className="text-xs font-black text-[#0b5c38] font-mono">
                      ₹{order.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};