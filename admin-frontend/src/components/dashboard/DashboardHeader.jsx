import React from 'react';
import { RefreshCw, Clock, Shield } from 'lucide-react';

export const DashboardHeader = ({ user, lastRefreshed, onRefresh, refreshing }) => {
  const formatTime = (date) => {
    if (!date) return 'Just now';
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#15372B] via-[#10271F] to-[#15372B] border border-[#10271F]/40 p-6 md:p-8 shadow-xl">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A04A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#C5A04A]/20 text-[#C5A04A] border border-[#C5A04A]/30">
              Live Production Console
            </span>
            <span className="text-white/40 text-xs">•</span>
            <span className="text-xs text-[#DCE6DD] flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#C5A04A]" />
              Refreshed: {formatTime(lastRefreshed)}
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight font-serif">
            Welcome, <span className="text-[#C5A04A]">{user?.name || 'Administrator'}</span>
          </h1>
          <p className="text-xs md:text-sm text-[#DCE6DD]/85 mt-1 max-w-2xl leading-relaxed">
            Live business overview across catalogue products, customer profiles, and custom design requests.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 items-center gap-2 text-xs">
            <Shield className="w-3.5 h-3.5 text-[#C5A04A]" />
            <span className="font-mono text-white font-medium">{user?.role || 'ADMIN'}</span>
          </div>

          <button
            onClick={onRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 active:bg-white/10 border border-white/20 text-xs font-semibold text-white transition-all shadow-sm disabled:opacity-50 cursor-pointer"
            title="Refresh dashboard metrics"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#C5A04A] ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
