import React from 'react';
import { ArrowLeft, LogOut, ShieldCheck } from 'lucide-react';

interface AdminMobileViewProps {
  onLogout: () => void;
  onGoHome: () => void;
}

export const AdminMobileView: React.FC<AdminMobileViewProps> = ({
  onLogout,
  onGoHome
}) => {
  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col relative max-w-md mx-auto shadow-2xl overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Header */}
      <div className="bg-white px-4 py-3 border-b border-slate-100 flex items-center justify-between shrink-0 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onGoHome}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700"
            aria-label="Back to Home"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Parchuno"
              className="w-8 h-8 rounded-lg bg-white border border-slate-100 object-contain shadow-xs"
            />
            <div>
              <h3 className="text-sm font-black text-slate-900 font-['Outfit'] leading-none">
                Parchuno Admin
              </h3>
              <p className="text-[10px] text-emerald-700 font-semibold mt-0.5">Dashboard</p>
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
          aria-label="Logout"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-3">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 text-[#0b5c38] flex items-center justify-center">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-black text-slate-900 font-['Outfit']">Admin Panel</h2>
        <p className="text-xs text-slate-500 max-w-60 leading-relaxed">
          Ready for your admin tools and order management views.
        </p>
      </div>
    </div>
  );
};
