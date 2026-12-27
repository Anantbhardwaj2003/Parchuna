import React, { useState, useEffect } from 'react';
import { X, MapPin, Check, Home, Building2, User, Plus } from 'lucide-react';
import type { Address } from '../../types/grocery';
import { API_BASE_URL } from '../../config/api';

interface SavedLocationsProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAddress: Address;
  onSelectAddress: (address: Address) => void;
}

export const SavedLocations: React.FC<SavedLocationsProps> = ({
  isOpen,
  onClose,
  selectedAddress,
  onSelectAddress
}) => {
  const [user, setUser] = useState<any>(null);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetch(`${API_BASE_URL}/api/users/me`, { credentials: 'include' })
        .then(async (response) => setUser(response.ok ? await response.json() : null))
        .catch(() => setUser(null));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectUserAddress = () => {
    if (!user) return;
    const newAddress: Address = {
      id: `user-${user.user_id}`,
      label: user.address_mode || 'Home',
      locality: user.address_line,
      city: 'Greater Faridabad',
      pincode: '121002',
      isDefault: true
    };
    onSelectAddress(newAddress);
    onClose();
  };

  const isUserAddressSelected = user && selectedAddress.id === `user-${user.user_id}`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4 animate-in fade-in duration-300">
      <div 
        className="bg-white rounded-t-4xl sm:rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col animate-in slide-in-from-bottom-10 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Draggable indicator for mobile */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mt-4 mb-2 sm:hidden" />
        
        {/* Header */}
        <div className="p-4 px-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-100/50 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-emerald-700" />
            </div>
            <h2 className="text-base font-black text-slate-900 font-['Outfit']">
              Delivery Location
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors bg-slate-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="bg-emerald-50/70 border border-emerald-100/80 rounded-xl p-3 text-[11px] font-semibold text-emerald-900 flex items-start gap-2 shadow-inner">
            <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <span className="leading-snug">Delivering rapidly across all sectors of <b>Greater Faridabad Region</b> (Sectors 75 to 89, Neharpar, BPTP &amp; Omaxe).</span>
          </div>

          <div className="pt-2">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1 mb-3">Saved Addresses</h3>
            
            {user ? (
              <>
                <div
                onClick={handleSelectUserAddress}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isUserAddressSelected
                    ? 'border-emerald-500 bg-emerald-50/60 shadow-sm ring-4 ring-emerald-500/10'
                    : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50 shadow-2xs'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                      isUserAddressSelected ? 'bg-linear-to-tr from-[#0b5c38] to-emerald-600 text-white' : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {user.address_mode === 'Home' ? (
                      <Home className="w-5 h-5" />
                    ) : user.address_mode === 'Office' ? (
                      <Building2 className="w-5 h-5" />
                    ) : (
                      <MapPin className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-slate-900">{user.address_mode || 'Saved Address'}</span>
                      <span className="text-[9px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded tracking-wide">
                        DEFAULT
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 font-medium leading-relaxed">{user.address_line}</p>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1">
                      Greater Faridabad - 121002
                    </p>
                  </div>
                </div>

                {isUserAddressSelected && (
                  <div className="w-6 h-6 rounded-full bg-[#0b5c38] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Check className="w-3.5 h-3.5 stroke-3" />
                  </div>
                )}
              </div>
              <div className="relative mt-3">
                <button 
                  onClick={() => {
                    setShowTooltip(true);
                    setTimeout(() => setShowTooltip(false), 3000);
                  }}
                  className="w-full p-3.5 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-500 hover:text-[#0b5c38] hover:border-[#0b5c38] hover:bg-emerald-50/50 transition-all font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  Add New Delivery Address
                </button>
                {showTooltip && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max max-w-62.5 px-4 py-2.5 bg-slate-900/95 backdrop-blur-sm border border-slate-700/50 text-white text-[11px] rounded-xl shadow-2xl animate-in fade-in zoom-in-95 duration-200 pointer-events-none z-10 flex items-center gap-2 font-bold tracking-wide">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    This feature is coming soon
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-[6px] border-transparent border-t-slate-900/95"></div>
                  </div>
                )}
              </div>
            </>
            ) : (
              <div className="text-center p-6 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-2xs border border-slate-100">
                  <User className="w-5 h-5 text-slate-400" />
                </div>
                <h4 className="text-sm font-black text-slate-800 mb-1">No Saved Addresses</h4>
                <p className="text-xs text-slate-500 font-medium mb-4">Please log in to your account to view your saved delivery locations.</p>
                <button 
                  onClick={onClose}
                  className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-slate-800 transition-colors"
                >
                  Close & Login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
