import React from 'react';
import {
  Sparkles,
  PhoneCall,
  ClipboardCheck,
  MessageSquare,
  FileText,
  CheckCircle2,
  Scissors,
  ShieldCheck,
  PackageCheck,
  Truck,
  XCircle
} from 'lucide-react';

const statusMeta = {
  'New': {
    icon: Sparkles,
    badgeColor: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    countColor: 'text-sky-300'
  },
  'Contacted': {
    icon: PhoneCall,
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    countColor: 'text-blue-300'
  },
  'Requirement Confirmed': {
    icon: ClipboardCheck,
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    countColor: 'text-indigo-300'
  },
  'Design Discussion': {
    icon: MessageSquare,
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    countColor: 'text-purple-300'
  },
  'Quote Sent': {
    icon: FileText,
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    countColor: 'text-amber-300'
  },
  'Approved': {
    icon: CheckCircle2,
    badgeColor: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
    countColor: 'text-teal-300'
  },
  'Stitching': {
    icon: Scissors,
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    countColor: 'text-emerald-300'
  },
  'Quality Check': {
    icon: ShieldCheck,
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    countColor: 'text-cyan-300'
  },
  'Ready': {
    icon: PackageCheck,
    badgeColor: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
    countColor: 'text-lime-300'
  },
  'Delivered': {
    icon: Truck,
    badgeColor: 'bg-slate-700/40 text-slate-300 border-slate-700',
    countColor: 'text-slate-300'
  },
  'Cancelled': {
    icon: XCircle,
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    countColor: 'text-rose-400'
  }
};

export const RequestStatusGrid = ({ requestStatus = {} }) => {
  const statuses = Object.keys(statusMeta);

  return (
    <div className="bg-white border border-[#DCE6DD] rounded-3xl p-6 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#DCE6DD] pb-3">
        <div>
          <h2 className="text-base font-bold text-[#15372B] tracking-wide flex items-center gap-2 font-serif">
            <Scissors className="w-4 h-4 text-[#C5A04A]" />
            <span>Custom Design Lifecycle Pipeline</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time distribution across all 11 bespoke stitching & creation stages
          </p>
        </div>
        <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-[#F8F6F0] text-[#15372B] border border-[#DCE6DD] self-start sm:self-auto">
          Phase 4 Workflow
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {statuses.map((statusName) => {
          const count = requestStatus[statusName] || 0;
          const meta = statusMeta[statusName];
          const Icon = meta.icon;

          return (
            <div
              key={statusName}
              className={`p-3.5 rounded-2xl bg-[#F8F6F0] border ${
                count > 0 ? 'border-[#DCE6DD] shadow-xs' : 'border-[#DCE6DD]/60 opacity-80'
              } flex flex-col justify-between gap-2 hover:border-[#15372B]/40 hover:bg-white transition-all`}
            >
              <div className="flex items-center justify-between">
                <span className={`w-7 h-7 rounded-lg border flex items-center justify-center ${meta.badgeColor} shadow-xs`}>
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className={`text-base font-bold font-mono ${count > 0 ? 'text-[#15372B]' : 'text-gray-400'}`}>
                  {count}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#15372B] truncate" title={statusName}>
                {statusName}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RequestStatusGrid;
