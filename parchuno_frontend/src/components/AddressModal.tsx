import React, { useState } from 'react';
import { X, MapPin, Check, Plus, Home, Briefcase, Heart } from 'lucide-react';
import type { Address } from '../types/grocery';

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  addresses: Address[];
  selectedAddress: Address;
  onSelectAddress: (address: Address) => void;
  onAddAddress: (newAddr: Address) => void;
}

export const AddressModal: React.FC<AddressModalProps> = ({
  isOpen,
  onClose,
  addresses,
  selectedAddress,
  onSelectAddress,
  onAddAddress
}) => {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [label, setLabel] = useState('Home');
  const [locality, setLocality] = useState('');
  const [city, setCity] = useState('Greater Faridabad');
  const [pincode, setPincode] = useState('121002');

  if (!isOpen) return null;

  const handleAddNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!locality.trim()) return;

    const newAddr: Address = {
      id: `addr-${Date.now()}`,
      label,
      locality: locality.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      isDefault: false
    };

    onAddAddress(newAddr);
    onSelectAddress(newAddr);
    setIsAddingNew(false);
    setLocality('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 px-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-700" />
            <h2 className="text-base font-bold text-slate-900 font-['Outfit']">
              Choose Delivery Location
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {!isAddingNew ? (
            <>
              <div className="bg-emerald-50/70 border border-emerald-100/80 rounded-xl p-2.5 text-xs text-emerald-900 flex items-center gap-2">
                <span className="text-base">📍</span>
                <span>Delivering across all sectors of <b>Greater Faridabad Region</b> (Sectors 75 to 89, Neharpar, BPTP &amp; Omaxe).</span>
              </div>

              {/* Saved addresses list */}
              <div className="space-y-2.5">
                {addresses.map((addr) => {
                  const isSelected = selectedAddress.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => {
                        onSelectAddress(addr);
                        onClose();
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-500/20'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {addr.label === 'Home' ? (
                            <Home className="w-4 h-4" />
                          ) : addr.label === 'Office' ? (
                            <Briefcase className="w-4 h-4" />
                          ) : (
                            <Heart className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-900">{addr.label}</span>
                            {addr.isDefault && (
                              <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-medium">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{addr.locality}</p>
                          <p className="text-[11px] text-slate-400">
                            {addr.city} - {addr.pincode}
                          </p>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add new button */}
              <button
                onClick={() => setIsAddingNew(true)}
                className="w-full py-2.5 px-4 rounded-xl border border-dashed border-emerald-300 text-emerald-800 font-semibold text-xs hover:bg-emerald-50/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-3"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Address</span>
              </button>
            </>
          ) : (
            <form onSubmit={handleAddNew} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Address Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Home', 'Office', 'Other'].map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setLabel(type)}
                      className={`py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                        label === type
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Locality / Society / Street Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Block C, Green Park Extension"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Pincode</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingNew(false)}
                  className="flex-1 py-2 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 px-3 rounded-xl bg-[#0b5c38] text-white text-xs font-semibold hover:bg-[#094b2e]"
                >
                  Save &amp; Deliver Here
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};