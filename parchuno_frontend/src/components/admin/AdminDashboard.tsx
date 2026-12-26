import React from 'react';
import { LayoutDashboard, LogOut } from 'lucide-react';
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
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 flex flex-col lg:flex-row font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 bg-white border-r border-slate-200/80 flex-col justify-between p-5 shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="Parchuno"
              className="w-9 h-9 rounded-xl bg-white border border-slate-100 object-contain shadow-xs"
            />
            <div>
              <h1 className="text-base font-black text-slate-900 font-['Outfit'] leading-none">
                Parchuna
              </h1>
            </div>
          </div>

          <nav className="space-y-1.5 text-xs font-bold">
            <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-emerald-50 text-[#0b5c38]">
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview</span>
            </div>
            {/* <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-500">
              <Package className="w-4 h-4" />
              <span>Orders</span>
            </div>
            <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-slate-500">
              <Users className="w-4 h-4" />
              <span>Customers</span>
            </div> */}
          </nav>
        </div>

        <button
          onClick={handleExitAdmin}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit to Store</span>
        </button>
      </aside>

      {/* Main Content Area (Mobile + Desktop) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200/80 px-4 sm:px-6 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 lg:hidden">
            <img
              src="/logo.png"
              alt="Parchuno"
              className="w-8 h-8 rounded-lg bg-white border border-slate-100 object-contain shadow-xs"
            />
            <div>
              <h1 className="text-sm font-black text-slate-900 font-['Outfit'] leading-none">
                Parchuna Admin
              </h1>
              <p className="text-[10px] text-[#0b5c38] font-semibold mt-0.5">Dashboard</p>
            </div>
          </div>

          <h2 className="hidden lg:block text-lg font-black text-slate-900 font-['Outfit']">
            Dashboard Overview
          </h2>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExitAdmin}
              className="lg:hidden p-2 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
              aria-label="Exit to Store"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Responsive Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <AdminOrderManagement />
        </main>
      </div>
    </div>
  );
};
