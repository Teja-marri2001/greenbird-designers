import React from 'react';
import { Sparkles, Calendar, User, Tag } from 'lucide-react';

export const RecentRequests = ({ requests = [] }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      'New': 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      'Contacted': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      'Requirement Confirmed': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      'Design Discussion': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      'Quote Sent': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      'Approved': 'bg-teal-500/10 text-teal-400 border-teal-500/20',
      'Stitching': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      'Quality Check': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      'Ready': 'bg-lime-500/10 text-lime-400 border-lime-500/20',
      'Delivered': 'bg-slate-700/40 text-slate-300 border-slate-700',
      'Cancelled': 'bg-rose-500/10 text-rose-400 border-rose-500/20'
    };

    const cls = map[status] || 'bg-slate-800 text-slate-300 border-slate-700';

    return (
      <span className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border ${cls}`}>
        {status || 'Unknown'}
      </span>
    );
  };

  return (
    <div className="bg-white border border-[#DCE6DD] rounded-3xl p-6 shadow-xs space-y-4 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-[#DCE6DD] pb-3">
        <div>
          <h2 className="text-base font-bold text-[#15372B] tracking-wide flex items-center gap-2 font-serif">
            <Sparkles className="w-4 h-4 text-[#C5A04A]" />
            <span>Recent Custom Requests</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Latest design requirements received</p>
        </div>
        <span className="text-[11px] font-mono text-gray-500">
          Showing {requests.length} Latest
        </span>
      </div>

      {requests.length === 0 ? (
        <div className="py-12 text-center text-gray-400 space-y-2">
          <Sparkles className="w-8 h-8 mx-auto text-gray-300 opacity-50" />
          <p className="text-xs font-medium">No custom requests yet.</p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6DD] text-[#15372B]/70 uppercase tracking-wider font-mono text-[10px]">
                  <th className="pb-3 font-semibold">Reference</th>
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Clothing / Occasion</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE6DD]/60">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-[#F8F6F0]/60 transition-colors">
                    <td className="py-3 font-mono font-bold text-[#15372B]">
                      {req.reference_number}
                    </td>
                    <td className="py-3 font-medium text-gray-800">
                      {req.customer?.name || 'Valued Customer'}
                    </td>
                    <td className="py-3 text-gray-700">
                      <div className="flex flex-col">
                        <span className="font-semibold text-[#15372B]">{req.clothing_type}</span>
                        {req.occasion && (
                          <span className="text-[11px] text-gray-500">{req.occasion}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3">
                      {getStatusBadge(req.status)}
                    </td>
                    <td className="py-3 text-gray-500 text-right font-mono">
                      {formatDate(req.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Stack View */}
          <div className="md:hidden space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[#15372B] text-xs">
                    {req.reference_number}
                  </span>
                  {getStatusBadge(req.status)}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#15372B]">{req.clothing_type}</p>
                  {req.occasion && (
                    <p className="text-xs text-gray-500">{req.occasion}</p>
                  )}
                </div>

                <div className="pt-2 border-t border-[#DCE6DD] flex items-center justify-between text-xs text-gray-500 font-mono">
                  <span className="flex items-center gap-1 text-gray-700">
                    <User className="w-3 h-3 text-gray-400" />
                    {req.customer?.name || 'Valued Customer'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    {formatDate(req.created_at)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default RecentRequests;
