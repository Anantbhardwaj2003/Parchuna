import React from 'react';
import { LayoutDashboard, LogOut, ShieldCheck } from 'lucide-react';
import { AdminOrderManagement } from './AdminOrderManagement';

export const AdminDashboard: React.FC = () => {
  const handleExitAdmin = async () => {
    try {
      await fetch('http://localhost:8000/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch {
      // Leave the dashboard even if logout cannot reach the backend.
    }
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen w-full bg-[#f4f6fb] text-slate-900 flex flex-col lg:flex-row font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:sticky lg:top-0 lg:h-screen bg-white border-r border-slate-200/70 flex-col justify-between p-5 shrink-0 shadow-[2px_0_12px_rgba(15,23,42,0.02)]">
        <div className="space-y-7">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 px-1">
            <div className="w-10 h-10 rounded-2xl bg-[#f4f6fb] border border-slate-200/80 p-1 flex items-center justify-center shrink-0 shadow-xs">
              <img
                src="/logo.png"
                alt="Parchuna"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div>
              <h1 className="text-base font-black text-slate-900 font-['Outfit'] tracking-tight leading-none">
                Parchuna
              </h1>
              <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0c831f]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
                Admin Panel
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-2">
            <p className="px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Operations
            </p>
            <nav className="space-y-1 text-xs font-bold">
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#ecfdf3] text-[#0c831f] border border-[#bbf7d0]/80 shadow-xs">
                <span className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Overview</span>
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#0c831f]" />
              </div>
              {/* <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer">
                <Package className="w-4 h-4" />
                <span>Orders</span>
              </div>
              <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer">
                <Users className="w-4 h-4" />
                <span>Customers</span>
              </div> */}
            </nav>
          </div>
        </div>

        {/* Footer / Exit Button */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/60 text-[11px] font-semibold text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#0c831f] shrink-0" />
            <span className="truncate">Store Admin Access</span>
          </div>
          <button
            onClick={handleExitAdmin}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-extrabold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200/60 active:scale-[0.98] transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Exit to Store</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (Mobile + Desktop) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/70 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between shrink-0">
          {/* Mobile Brand */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-[#f4f6fb] border border-slate-200/80 p-1 flex items-center justify-center shrink-0">
              <img
                src="/logo.png"
                alt="Parchuna"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div>
              <h1 className="text-sm font-black text-slate-900 font-['Outfit'] leading-none">
                Parchuna Admin
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] text-[#0c831f] font-extrabold mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16a34a] animate-pulse" />
                Live Dashboard
              </span>
            </div>
          </div>

          {/* Desktop Title */}
          <div className="hidden lg:flex items-center gap-3">
            <h2 className="text-lg font-black text-slate-900 font-['Outfit'] tracking-tight">
              Dashboard Overview
            </h2>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
              Real-time
            </span>
          </div>

          {/* Mobile Exit Action */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExitAdmin}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200/60 text-rose-600 text-xs font-extrabold hover:bg-rose-100 active:scale-95 transition-all cursor-pointer"
              aria-label="Exit to Store"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>
        </header>

        {/* Single, consistent workspace padding */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 lg:py-6 max-w-7xl w-full mx-auto">
          <AdminOrderManagement />
        </main>
      </div>
    </div>
  );
};