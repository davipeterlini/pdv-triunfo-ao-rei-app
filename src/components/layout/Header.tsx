import React from "react";
import { useAuth } from "../../contexts/AuthContext";

export const Header: React.FC = () => {
  const { user, signOut } = useAuth();

  return (
    <header className="h-14 bg-[#1e293b] border-b border-white/[0.08] flex items-center px-6 justify-between flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-violet-600 rounded-lg p-1.5">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <line x1="6" y1="8" x2="18" y2="8" />
            <line x1="6" y1="12" x2="14" y2="12" />
            <line x1="6" y1="16" x2="10" y2="16" />
          </svg>
        </div>
        <h1 className="text-lg font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          PDV Triunfo ao Rei
        </h1>
      </div>
      {user && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-white/10" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-sm font-medium">
                {user.name.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-white">{user.name}</p>
              <p className="text-xs text-white/40">{user.email}</p>
            </div>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/[0.05] transition-all"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      )}
    </header>
  );
};