import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  User,
  ShieldCheck,
  Loader2,
  Zap,
  Package,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { API_BASE_URL } from '../../config/api';
import { AdminDashboard } from './AdminDashboard';

export const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/api/admin/me`, { credentials: 'include' })
      .then((response) => {
        if (active && response.ok) setIsAuthenticated(true);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.detail || 'Invalid username or password. Please try again.');
      }
      setPassword('');
      setIsAuthenticated(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : 'Unable to sign in'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-[#f6f7f9] font-['Plus_Jakarta_Sans',sans-serif]">
        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-3">
          <Loader2 className="w-6 h-6 text-[#0b5c38] animate-spin" />
        </div>
        <p className="text-xs font-semibold text-slate-500 tracking-wide">
          Verifying session...
        </p>
      </main>
    );
  }

  if (isAuthenticated) return <AdminDashboard />;

  return (
    <main className="min-h-screen bg-[#f6f7f9] text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] flex flex-col lg:flex-row">
      {/* Left Brand Showcase Panel (Desktop) */}
      <aside className="hidden lg:flex lg:w-[46%] xl:w-[42%] bg-[#0b5c38] text-white relative overflow-hidden flex-col justify-between p-10 xl:p-14">
        {/* Subtle Decorative Background Circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-20 w-md h-112 rounded-full bg-emerald-300/10 blur-3xl pointer-events-none" />

        {/* Top Logo */}
        <div className="relative z-10 flex items-center justify-between">
          <a
            href="/"
            className="inline-flex items-center gap-3 group"
            aria-label="Back to Parchuno store"
          >
            <img
              src="/logo.png"
              alt="Parchuno"
              className="w-11 h-11 rounded-2xl bg-white p-1 object-contain shadow-md transition-transform group-hover:scale-105"
            />
            <div>
              <span className="block text-xl font-black font-['Outfit'] tracking-tight leading-none">
                Parchuno
              </span>
            </div>
          </a>
        </div>

        {/* Center Pitch */}
        <div className="relative z-10 my-auto max-w-md">
          <h2 className="text-3xl xl:text-4xl font-black font-['Outfit'] leading-tight tracking-tight">
            Manage your dark store in real time.
          </h2>
          <p className="mt-4 text-emerald-100/85 text-sm xl:text-base leading-relaxed">
            Control inventory, monitor incoming orders, update catalog pricing, and keep deliveries moving fast—all from one place.
          </p>

          {/* Feature Highlights */}
          <div className="mt-8 grid gap-3">
            <div className="flex items-center gap-3.5 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold leading-snug">Instant Order Dispatch</p>
                <p className="text-xs text-emerald-100/75">Track packing & delivery status live</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-3.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-300/20 text-emerald-200 flex items-center justify-center shrink-0">
                <Package className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold leading-snug">Smart Inventory Control</p>
                <p className="text-xs text-emerald-100/75">Low-stock alerts & one-tap updates</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-3.5">
              <div className="w-9 h-9 rounded-xl bg-sky-300/20 text-sky-200 flex items-center justify-center shrink-0">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold leading-snug">Store Analytics</p>
                <p className="text-xs text-emerald-100/75">Daily revenue & top-selling insights</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-2 text-xs text-emerald-200/75 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-300" />
          <span>Encrypted admin access &bull; Authorized personnel only</span>
        </div>
      </aside>

      {/* Right Login Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="w-full px-5 sm:px-8 py-4 flex items-center justify-between bg-white lg:bg-transparent border-b border-slate-200/70 lg:border-b-0">
          <a
            href="/"
            className="inline-flex lg:hidden items-center gap-2.5"
            aria-label="Back to Parchuno store"
          >
            <img
              src="/logo.png"
              alt="Parchuno"
              className="w-9 h-9 rounded-xl bg-white border border-slate-200 object-contain shadow-xs"
            />
            <span className="text-base font-black font-['Outfit'] tracking-tight">
              Parchuno
            </span>
          </a>

          <div className="hidden lg:block" />

          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-white border border-slate-200/80 hover:border-slate-300 hover:text-slate-900 px-3.5 py-2 rounded-xl shadow-xs transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Store</span>
          </a>
        </header>

        {/* Form Card Container */}
        <section className="flex-1 flex items-center justify-center px-5 py-10 sm:py-14">
          <div className="w-full max-w-100">
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-[0_12px_40px_-15px_rgba(15,23,42,0.08)]">
              {/* Card Header */}
              <div className="mb-7">
                <h1 className="text-2xl sm:text-[26px] font-black font-['Outfit'] text-slate-900 tracking-tight">
                  Welcome back
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  Sign in with your administrator credentials to continue.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username Field */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-username"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Username
                  </label>
                  <div className="relative group">
                    <User className="w-4 h-4 text-slate-400 group-focus-within:text-[#0b5c38] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors pointer-events-none" />
                    <input
                      id="admin-username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      placeholder="Enter your username"
                      required
                      value={username}
                      onChange={(event) => {
                        setUsername(event.target.value);
                        setError('');
                      }}
                      className="w-full h-12 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 placeholder:font-normal outline-none focus:border-[#0b5c38] focus:ring-4 focus:ring-emerald-600/10 transition-all"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Password
                  </label>
                  <div className="relative group">
                    <Lock className="w-4 h-4 text-slate-400 group-focus-within:text-[#0b5c38] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors pointer-events-none" />
                    <input
                      id="admin-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      required
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setError('');
                      }}
                      className="w-full h-12 pl-10 pr-12 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white text-sm font-medium text-slate-900 placeholder:text-slate-400 placeholder:font-normal outline-none focus:border-[#0b5c38] focus:ring-4 focus:ring-emerald-600/10 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 w-12 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error Banner */}
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-rose-700 bg-rose-50 border border-rose-200/70 rounded-xl px-3.5 py-3"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-12 mt-2 rounded-xl bg-[#0b5c38] text-white text-sm font-bold shadow-sm hover:bg-[#094d2f] active:scale-[0.985] disabled:opacity-70 disabled:pointer-events-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <span>Sign in to Dashboard</span>
                  )}
                </button>
              </form>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400 font-medium">
              &copy; {new Date().getFullYear()} Parchuno. Secure Admin Access.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};