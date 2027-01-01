import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  ChevronDown,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  HelpCircle,
  Globe,
  LockKeyhole,
  Phone,
  QrCode,
  ShieldCheck,
  UserRound,
  Zap,
} from 'lucide-react';

type LoginTab = 'password' | 'otp';

export const RiderLogin = () => {
  const [activeTab, setActiveTab] = useState<LoginTab>('password');
  const [riderId, setRiderId] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (activeTab === 'password') {
      setMessage(
        'Rider sign-in is not connected yet. Rider authentication must be set up on the backend.'
      );
    } else {
      setMessage(
        'OTP login is not connected yet. SMS/OTP verification must be set up on the backend.'
      );
    }
  };

  const perks = [
    {
      icon: Zap,
      title: 'Weekly Payouts',
      subtitle: 'Earn up to ₹35,000/month',
    },
    {
      icon: Clock,
      title: 'Flexible Shifts',
      subtitle: 'Work full-time or part-time',
    },
    {
      icon: ShieldCheck,
      title: 'Insurance Cover',
      subtitle: 'Medical & accident coverage',
    },
    {
      icon: Headphones,
      title: '24/7 Rider Support',
      subtitle: 'Dedicated partner helpline',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="px-4 sm:px-8 h-16 flex justify-between items-center bg-white border-b border-slate-200 sticky top-0 z-20">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back to customer store</span>
          <span className="sm:hidden">Back</span>
        </a>

        {/* Center Brand Logo */}
        <div className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Parchuna" className="w-7 h-7 object-contain" />
          <span className="text-lg font-bold tracking-tight text-emerald-700">parchuna</span>
        </div>

      </header>

      {/* Main Split Content */}
      <div className="flex-1 grid lg:grid-cols-2">
        {/* Left Promotional Panel (Desktop) */}
        <section className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-700 to-emerald-800 text-white p-10 xl:p-14 flex-col justify-between">
          {/* Decorative circular glow behind rider */}
          <div className="pointer-events-none absolute -right-24 bottom-0 w-[520px] h-[520px] rounded-full bg-emerald-50/95" />

          <div className="relative z-10 max-w-md">
            <h2 className="text-4xl xl:text-5xl font-bold tracking-tight leading-tight">
              Deliver with Parchuna
            </h2>
            <p className="mt-3 text-emerald-100 text-base leading-relaxed">
              Earn on your own schedule with India&apos;s fastest growing delivery fleet.
            </p>

            {/* Perks List */}
            <div className="mt-9 space-y-5">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div key={perk.title} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{perk.title}</h3>
                      <p className="text-xs text-emerald-100/90 mt-0.5">{perk.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Optional Rider Illustration/Image (place image at public/rider-hero.png) */}
          <img
            src="/rider-hero.png"
            alt="Parchuna delivery partner"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className="pointer-events-none select-none absolute bottom-0 right-4 xl:right-10 h-[78%] max-h-[600px] w-auto object-contain z-10"
          />

        </section>

        {/* Right Sign-In Panel */}
        <section className="flex flex-col items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
              <Bike className="w-6 h-6" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Rider Sign In</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Access your delivery dashboard, track earnings, and manage shifts.
            </p>

            {/* Login Mode Tabs */}
            <div className="mt-6 border-b border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('password');
                  setMessage('');
                }}
                className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === 'password'
                    ? 'border-emerald-700 text-emerald-700'
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                Password Login
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {activeTab === 'password' ? (
                <>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="rider-id"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Rider ID or Phone Number
                    </label>
                    <div className="relative">
                      <UserRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        required
                        id="rider-id"
                        autoComplete="username"
                        value={riderId}
                        onChange={(event) => {
                          setRiderId(event.target.value);
                          setMessage('');
                        }}
                        placeholder="Enter Rider ID or 10-digit phone number"
                        className="w-full h-12 pl-10 pr-4 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white text-sm outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="rider-password"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <LockKeyhole className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        required
                        id="rider-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          setMessage('');
                        }}
                        placeholder="Enter your password"
                        className="w-full h-12 pl-10 pr-12 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white text-sm outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        aria-pressed={showPassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={keepSignedIn}
                        onChange={(e) => setKeepSignedIn(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
                      />
                      Keep me signed in
                    </label>
                    <a
                      href="/rider/forgot-password"
                      className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
                    >
                      Forgot Password?
                    </a>
                  </div>
                </>
              ) : (
                <div className="space-y-1.5">
                  <label
                    htmlFor="rider-phone"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Registered Mobile Number
                  </label>
                  <div className="relative flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 text-sm font-medium text-slate-700">
                      +91
                    </span>
                    <div className="relative flex-1">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        required
                        id="rider-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value.replace(/\D/g, ''));
                          setMessage('');
                        }}
                        placeholder="Enter 10-digit mobile number"
                        className="w-full h-12 pl-9 pr-4 rounded-r-xl border border-slate-200 bg-slate-50/70 focus:bg-white text-sm outline-none focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10 transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {message && (
                <p
                  role="alert"
                  className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-800"
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 shadow-sm"
              >
                {activeTab === 'password' ? 'Sign In' : 'Send OTP'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-600">
              Don&apos;t have an account?{' '}
              <a
                href="/rider/register"
                className="font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
              >
                Join as a Partner
              </a>
            </p>
          </div>

          <p className="mt-6 text-center text-[11px] text-slate-500">
            By signing in, you agree to Parchuna&apos;s Partner{' '}
            <a href="/terms" className="text-emerald-700 hover:underline">
              Terms of Service
            </a>{' '}
            &amp;{' '}
            <a href="/privacy" className="text-emerald-700 hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
};