import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';

export const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  React.useEffect(() => {
    let active = true;
    fetch('http://localhost:8000/api/admin/me', { credentials: 'include' })
      .then((response) => {
        if (active && response.ok) setIsAuthenticated(true);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const response = await fetch('http://localhost:8000/api/admin/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.detail || 'Unable to sign in');
      }
      setPassword('');
      setIsAuthenticated(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to sign in');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-2 border-emerald-200 border-t-[#0b5c38] rounded-full animate-spin" />
      </main>
    );
  }

  if (isAuthenticated) return <AdminDashboard />;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans',sans-serif] flex flex-col">
      <header className="w-full bg-white border-b border-slate-200/80 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="/" className="inline-flex items-center gap-2.5" aria-label="Back to Parchuno store">
            <img
              src="/logo.png"
              alt="Parchuno"
              className="w-9 h-9 rounded-xl bg-white border border-slate-100 object-contain shadow-xs"
            />
            <span className="text-base font-black font-['Outfit']">Parchuno</span>
          </a>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Store</span>
          </a>
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-sm">
          <div className="mb-6 text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-[#0b5c38] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0b5c38]">Admin Console</p>
            <h1 className="mt-1 text-2xl font-black font-['Outfit']">Sign in</h1>
            <p className="mt-1 text-sm text-slate-500">Use your administrator account.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-username" className="text-xs font-bold text-slate-700">Username</label>
              <input
                id="admin-username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(event) => { setUsername(event.target.value); setError(''); }}
                className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-[#0b5c38] focus:ring-2 focus:ring-emerald-700/10"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-password" className="text-xs font-bold text-slate-700">Password</label>
              <div className="relative">
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => { setPassword(event.target.value); setError(''); }}
                  className="w-full h-11 px-3 pr-11 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:border-[#0b5c38] focus:ring-2 focus:ring-emerald-700/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 w-11 flex items-center justify-center text-slate-400 hover:text-slate-700"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs leading-relaxed text-rose-700 bg-rose-50 border border-rose-100 rounded-xl px-3 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-xl bg-[#0b5c38] text-white text-sm font-bold hover:bg-[#094d2f] active:scale-[0.99] transition"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};