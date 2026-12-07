import React from 'react';
import { Users, Phone, Mail, Calendar } from 'lucide-react';

export const RecentCustomers = ({ customers = [] }) => {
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

  return (
    <div className="bg-white border border-[#DCE6DD] rounded-3xl p-6 shadow-xs space-y-4 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-[#DCE6DD] pb-3">
        <div>
          <h2 className="text-base font-bold text-[#15372B] tracking-wide flex items-center gap-2 font-serif">
            <Users className="w-4 h-4 text-[#C5A04A]" />
            <span>Recent Customers</span>
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Recently registered client contacts</p>
        </div>
        <span className="text-[11px] font-mono text-gray-500">
          Showing {customers.length} Latest
        </span>
      </div>

      {customers.length === 0 ? (
        <div className="py-12 text-center text-gray-400 space-y-2">
          <Users className="w-8 h-8 mx-auto text-gray-300 opacity-50" />
          <p className="text-xs font-medium">No customers yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {customers.map((cust) => {
            const initial = cust.name ? cust.name.charAt(0).toUpperCase() : 'C';

            return (
              <div
                key={cust.id}
                className="p-3.5 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] hover:border-[#15372B]/40 hover:bg-white transition-all flex items-center justify-between gap-3 shadow-xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#15372B]/10 border border-[#15372B]/20 flex items-center justify-center text-[#15372B] font-bold text-xs flex-shrink-0">
                    {initial}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#15372B] truncate">
                      {cust.name}
                    </p>
                    <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-0.5">
                      {cust.phone && (
                        <span className="font-mono truncate">{cust.phone}</span>
                      )}
                      {cust.phone && cust.email && (
                        <span className="text-gray-300">•</span>
                      )}
                      {cust.email && (
                        <span className="truncate">{cust.email}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                    <Calendar className="w-2.5 h-2.5" />
                    {formatDate(cust.created_at)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecentCustomers;
