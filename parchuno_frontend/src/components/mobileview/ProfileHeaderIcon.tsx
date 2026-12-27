import React, { useState, useEffect } from 'react';
import { UserPlus } from 'lucide-react';
import { API_BASE_URL } from '../../config/api';

interface ProfileHeaderIconProps {
  onOpenProfile: () => void;
}

export const ProfileHeaderIcon: React.FC<ProfileHeaderIconProps> = ({ 
  onOpenProfile
}) => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    let active = true;
    const checkUser = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/users/me`, {
          credentials: 'include'
        });
        const currentUser = response.ok ? await response.json() : null;
        if (active) setUser(currentUser);
      } catch {
        if (active) setUser(null);
      }
    };

    const handleAuthChange = () => { void checkUser(); };
    void checkUser();
    window.addEventListener('auth_change', handleAuthChange);
    return () => {
      active = false;
      window.removeEventListener('auth_change', handleAuthChange);
    };
  }, []);

  const needsDetailsFilled = !user;
  const initials = user ? `${user.first_name?.[0] || ''}${user.last_name?.[0] || ''}`.toUpperCase() : 'G';

  return (
    <div className="flex items-center gap-1.5 shrink-0 relative">
      {/* Improved Premium Tooltip */}
      {needsDetailsFilled && (
        <div className="absolute top-12 right-0 w-52 bg-white border border-rose-100 p-3 rounded-2xl shadow-[0_12px_30px_-10px_rgba(244,63,94,0.3)] z-50 animate-bounce pointer-events-none flex items-start gap-2.5">
          {/* Arrow pointing up */}
          <div className="absolute -top-1.5 right-3.5 w-3 h-3 bg-white border-l border-t border-rose-100 rotate-45 rounded-tl-xs"></div>
          
          <div className="mt-0.5 bg-rose-50 text-rose-500 p-1.5 rounded-full shrink-0">
            <UserPlus className="w-3.5 h-3.5" />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-black text-rose-600 leading-none">Action Required</span>
            <span className="text-[10px] text-slate-500 leading-snug font-medium">Tap here to setup your delivery address and personal profile.</span>
          </div>
        </div>
      )}

      <div className="relative flex items-center justify-center">
        {/* Rotating Ring Indicator */}
        {needsDetailsFilled && (
          <>
            <div className="absolute -inset-1 rounded-full border border-rose-100"></div>
            <div className="absolute -inset-1 rounded-full border-2 border-rose-500 border-r-transparent border-b-transparent animate-spin duration-1000"></div>
          </>
        )}

        <button
          onClick={onOpenProfile}
          className={`w-8 h-8 rounded-full border font-extrabold text-xs flex items-center justify-center shadow-2xs transition-colors relative z-10 ${
            user ? 'bg-linear-to-tr from-[#0b5c38] to-emerald-600 text-white border-emerald-800' : 'bg-emerald-100/90 border-emerald-300 text-emerald-900 hover:bg-emerald-200'
          }`}
          title="My Account"
        >
          {initials}
        </button>
      </div>
    </div>
  );
};
