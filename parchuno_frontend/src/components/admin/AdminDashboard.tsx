import React from 'react';
import { LayoutDashboard, LogOut, ShieldCheck } from 'lucide-react';
import { AdminOrderManagement } from './AdminOrderManagement';
import { API_BASE_URL } from '../../config/api';

export const AdminDashboard: React.FC = () => {
  const handleExitAdmin = async () => {
    try {
      await fetch(`${API_BASE_URL}/api/admin/logout`, {
        method: 'POST',
        credentials: 'include'
      });
    } catch {
      // Leave the dashboard even if logout cannot reach the backend.
    }
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-900 flex flex-col lg:flex-row font-['Inter',system-ui,sans-serif] antialiased">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:sticky lg:top-0 lg:h-screen bg-white border-r border-slate-200/80 flex-col justify-between p-5 shrink-0">
        <div className="space-y-8">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 px-1">
            <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/80 p-1 flex items-center justify-center shrink-0">
              <img
                src="/logo.png"
                alt="Parchuna"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div>
              <h1 className="text-[15px] font-semibold text-slate-900 tracking-tight leading-none">
                Parchuna
              </h1>
              <span className="inline-flex items-center gap-1.5 mt-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Admin Panel
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-2">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Operations
            </p>
            <nav className="space-y-1 text-xs font-medium">
              <div className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-emerald-50/80 text-emerald-700 border border-emerald-200/60">
                <span className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4 text-emerald-600" />
                  <span>Overview</span>
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              {/* <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer">
                <Package className="w-4 h-4" />
                <span>Orders</span>
              </div>
              <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer">
                <Users className="w-4 h-4" />
                <span>Customers</span>
              </div> */}
            </nav>
          </div>
        </div>

        {/* Footer / Exit Button */}
        <div className="space-y-2.5 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200/70 text-[11px] font-medium text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="truncate">Store Admin Access</span>
          </div>
          <button
            onClick={handleExitAdmin}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50/70 hover:bg-rose-100/80 border border-rose-200/70 active:scale-[0.98] transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit to Store</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (Mobile + Desktop) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between shrink-0">
          {/* Mobile Brand */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/80 p-1 flex items-center justify-center shrink-0">
              <img
                src="/logo.png"
                alt="Parchuna"
                className="w-full h-full object-contain rounded"
              />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-900 leading-none">
                Parchuna Admin
              </h1>
              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-semibold mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Dashboard
              </span>
            </div>
          </div>

          {/* Desktop Title */}
          <div className="hidden lg:flex items-center gap-3">
            <h2 className="text-base font-semibold text-slate-900 tracking-tight">
              Dashboard Overview
            </h2>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-0.5 rounded-full">
              Real-time
            </span>
          </div>

          {/* Mobile Exit Action */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExitAdmin}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200/70 text-rose-600 text-xs font-semibold hover:bg-rose-100 active:scale-95 transition-all cursor-pointer"
              aria-label="Exit to Store"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit</span>
            </button>
          </div>
        </header>

        {/* Workspace */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          <AdminOrderManagement />
        </main>
      </div>
    </div>
  );
};