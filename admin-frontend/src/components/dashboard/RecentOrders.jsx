import React from 'react';
import { Scissors, Calendar, User, IndianRupee } from 'lucide-react';

export const RecentOrders = ({ orders = [] }) => {
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('en-IN', {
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
      'Pending': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      'Confirmed': 'bg-blue-500/15 text-blue-400 border-blue-500/30',
      'In Production': 'bg-teal-500/15 text-teal-400 border-teal-500/30',
      'Quality Check': 'bg-purple-500/15 text-purple-400 border-purple-500/30',
      'Ready to Ship': 'bg-lime-500/15 text-lime-400 border-lime-500/30',
      'Dispatched': 'bg-sky-500/15 text-sky-400 border-sky-500/30',
      'Delivered': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      'Cancelled': 'bg-rose-500/15 text-rose-400 border-rose-500/30'
    };

    const cls = map[status] || 'bg-slate-800 text-slate-300 border-slate-700';

    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-medium border ${cls}`}>
        {status || 'Unknown'}
      </span>
    );
  };

  return (
    <div className="bg-white border border-[#DCE6DD] rounded-3xl p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b border-[#DCE6DD] pb-3">
        <div>
          <h2 className="text-base font-bold text-[#15372B] tracking-wide flex items-center gap-2 font-serif">
            <Scissors className="w-4 h-4 text-[#C5A04A]" />
            <span>Active Stitching Orders</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Live atelier production & bespoke orders</p>
        </div>
        <span className="text-[11px] font-mono text-gray-500 font-medium">
          {orders.length} Recent
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="py-8 text-center text-gray-400 space-y-2">
          <Scissors className="w-8 h-8 mx-auto text-gray-300 opacity-40" />
          <p className="text-xs font-medium">No active orders yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#DCE6DD] text-[#15372B]/70 uppercase tracking-wider font-mono text-[10px]">
                <th className="pb-2.5 font-semibold">Order</th>
                <th className="pb-2.5 font-semibold">Client</th>
                <th className="pb-2.5 font-semibold">Stitching Stage</th>
                <th className="pb-2.5 font-semibold">Status</th>
                <th className="pb-2.5 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE6DD]/60">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#F8F6F0]/60 transition-colors">
                  <td className="py-2.5 font-mono font-bold text-[#15372B]">
                    {ord.order_number}
                  </td>
                  <td className="py-2.5 font-medium text-gray-800">
                    {ord.customer?.name || 'Walk-in Client'}
                  </td>
                  <td className="py-2.5 text-gray-700">
                    <span className="text-[11px] bg-[#F8F6F0] text-[#15372B] px-2 py-0.5 rounded border border-[#DCE6DD] font-medium">
                      {ord.stitching_stage || 'Not Assigned'}
                    </span>
                  </td>
                  <td className="py-2.5">
                    {getStatusBadge(ord.status)}
                  </td>
                  <td className="py-2.5 text-right font-mono text-[#15372B] font-bold">
                    ₹{Number(ord.total_amount || 0).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecentOrders;

