import React, { useState, useEffect, useCallback } from 'react';
import adminCustomRequestService from '../services/adminCustomRequestService';
import {
  Sparkles,
  Search,
  Filter,
  Eye,
  Check,
  X,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  IndianRupee,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  RefreshCw,
  Send
} from 'lucide-react';

const STATUS_LIST = [
  'New',
  'Contacted',
  'Requirement Confirmed',
  'Design Discussion',
  'Quote Sent',
  'Approved',
  'Stitching',
  'Quality Check',
  'Ready',
  'Delivered',
  'Cancelled'
];

export const CustomRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Filters
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Active Request Details Modal
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [statusUpdateVal, setStatusUpdateVal] = useState('');
  const [quoteAmountVal, setQuoteAmountVal] = useState('');
  const [estimatedDeliveryVal, setEstimatedDeliveryVal] = useState('');
  const [newNote, setNewNote] = useState('');

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page,
        limit: 10,
        status: selectedStatus || undefined,
        search: searchTerm.trim() || undefined
      };

      const res = await adminCustomRequestService.getCustomRequests(params);
      if (res && res.success) {
        setRequests(res.data?.requests || []);
        setTotalPages(res.data?.pagination?.totalPages || 1);
        setTotalCount(res.data?.pagination?.total || 0);
      } else {
        throw new Error(res?.message || 'Failed to fetch custom requests');
      }
    } catch (err) {
      setError(err.message || 'Error loading requests');
    } finally {
      setLoading(false);
    }
  }, [page, selectedStatus, searchTerm]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const showNotification = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const handleOpenDetail = async (reqSummary) => {
    try {
      setActionLoading(true);
      const res = await adminCustomRequestService.getCustomRequestById(reqSummary.id);
      if (res && res.success && res.data) {
        setSelectedRequest(res.data);
        setStatusUpdateVal(res.data.status || 'New');
        setQuoteAmountVal(res.data.quote_amount || '');
        setEstimatedDeliveryVal(res.data.estimated_delivery ? res.data.estimated_delivery.split('T')[0] : '');
      } else {
        setSelectedRequest(reqSummary);
        setStatusUpdateVal(reqSummary.status || 'New');
      }
    } catch (err) {
      setSelectedRequest(reqSummary);
      setStatusUpdateVal(reqSummary.status || 'New');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedRequest) return;
    try {
      setActionLoading(true);
      const res = await adminCustomRequestService.updateRequestStatus(selectedRequest.id, {
        status: statusUpdateVal,
        quote_amount: quoteAmountVal ? parseFloat(quoteAmountVal) : null,
        estimated_delivery: estimatedDeliveryVal || null
      });

      if (res && res.success) {
        showNotification(`Request #${selectedRequest.reference_number} updated to "${statusUpdateVal}".`);
        setSelectedRequest(res.data);
        fetchRequests();
      }
    } catch (err) {
      alert(err.message || 'Error updating status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!selectedRequest || !newNote.trim()) return;
    try {
      setActionLoading(true);
      const res = await adminCustomRequestService.addInternalNote(selectedRequest.id, newNote.trim());
      if (res && res.success) {
        showNotification('Internal note appended.');
        setSelectedRequest({
          ...selectedRequest,
          internal_notes: res.data.internal_notes
        });
        setNewNote('');
        fetchRequests();
      }
    } catch (err) {
      alert(err.message || 'Error appending note');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      'New': 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      'Contacted': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
      'Requirement Confirmed': 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
      'Design Discussion': 'bg-purple-500/15 text-purple-300 border-purple-500/30',
      'Quote Sent': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      'Approved': 'bg-teal-500/15 text-teal-300 border-teal-500/30',
      'Stitching': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      'Quality Check': 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
      'Ready': 'bg-lime-500/15 text-lime-300 border-lime-500/30',
      'Delivered': 'bg-stone-700/40 text-stone-300 border-stone-600',
      'Cancelled': 'bg-rose-500/15 text-rose-300 border-rose-500/30'
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium border ${map[status] || 'bg-stone-800 text-stone-300 border-stone-700'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="bg-[#15372B]/80 p-6 rounded-3xl border border-[#282B28] shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#C5A04A] text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            <span>Module 2 • Bespoke Workflow</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">Custom Design Requests</h1>
          <p className="text-xs text-[#DCE6DD]/80 mt-0.5">
            Manage customer design briefs, measurements, quotes, sketches & the 11-stage atelier pipeline
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchRequests}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[#DCE6DD] bg-[#10271F] border border-[#282B28] hover:border-[#C5A04A]/50 transition-colors"
          >
            <RefreshCw className="w-4 h-4 text-[#C5A04A]" />
            <span>Refresh Queue</span>
          </button>
        </div>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="bg-white border border-[#C5A04A] text-[#15372B] px-4 py-3 rounded-2xl flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Check className="w-4 h-4 text-[#C5A04A]" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)}>
            <X className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
          </button>
        </div>
      )}

      {/* Status Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => {
            setSelectedStatus('');
            setPage(1);
          }}
          className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all whitespace-nowrap cursor-pointer ${
            selectedStatus === ''
              ? 'bg-[#15372B] text-white font-bold shadow-xs'
              : 'bg-white text-[#15372B] hover:bg-[#F8F6F0] border border-[#DCE6DD]'
          }`}
        >
          All Requests ({totalCount})
        </button>
        {STATUS_LIST.map((st) => (
          <button
            key={st}
            onClick={() => {
              setSelectedStatus(st);
              setPage(1);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all whitespace-nowrap cursor-pointer ${
              selectedStatus === st
                ? 'bg-[#15372B] text-white font-bold shadow-xs'
                : 'bg-white text-[#15372B] hover:bg-[#F8F6F0] border border-[#DCE6DD]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="bg-white p-4 rounded-2xl border border-[#DCE6DD] flex items-center gap-3 shadow-xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            placeholder="Search by reference # (e.g. GBD-), customer name, garment type..."
            className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] pl-9 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A] focus:bg-white placeholder-gray-400"
          />
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white border border-[#DCE6DD] rounded-3xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#DCE6DD] flex items-center justify-between text-xs text-gray-500 bg-[#F8F6F0]">
          <span className="font-semibold text-[#15372B]">Displaying {requests.length} requests</span>
          <span>Page {page} of {totalPages}</span>
        </div>

        {loading ? (
          <div className="py-20 text-center space-y-3">
            <RefreshCw className="w-6 h-6 mx-auto text-[#15372B] animate-spin" />
            <p className="text-xs text-[#15372B] font-medium">Loading bespoke queue...</p>
          </div>
        ) : error ? (
          <div className="py-16 text-center text-rose-600 space-y-2">
            <p className="text-xs">{error}</p>
            <button onClick={fetchRequests} className="text-xs underline text-[#15372B] font-bold">Retry</button>
          </div>
        ) : requests.length === 0 ? (
          <div className="py-20 text-center text-gray-400 space-y-2">
            <Sparkles className="w-8 h-8 mx-auto opacity-40 text-gray-300" />
            <p className="text-xs">No custom requests found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6DD] text-[#15372B]/70 uppercase tracking-wider font-mono text-[10px] bg-[#F8F6F0]">
                  <th className="py-3 px-4 font-bold">Reference</th>
                  <th className="py-3 px-3 font-bold">Customer</th>
                  <th className="py-3 px-3 font-bold">Clothing / Occasion</th>
                  <th className="py-3 px-3 font-bold">Quote / Budget</th>
                  <th className="py-3 px-3 font-bold">Stage</th>
                  <th className="py-3 px-3 font-bold">Submitted</th>
                  <th className="py-3 px-4 font-bold text-right">View & Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE6DD]/60">
                {requests.map((r) => (
                  <tr key={r.id} className="hover:bg-[#F8F6F0]/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#15372B]">
                      {r.reference_number}
                    </td>
                    <td className="py-3 px-3">
                      <p className="font-semibold text-[#15372B]">{r.customer?.name || 'Client'}</p>
                      <p className="text-[10px] text-gray-500">{r.customer?.phone || r.customer?.email || '—'}</p>
                    </td>
                    <td className="py-3 px-3">
                      <p className="text-[#15372B] font-medium">{r.clothing_type}</p>
                      <p className="text-[10px] text-gray-500">{r.occasion || 'Custom'}</p>
                    </td>
                    <td className="py-3 px-3 font-mono">
                      {r.quote_amount ? (
                        <span className="text-[#15372B] font-bold">₹{Number(r.quote_amount).toLocaleString('en-IN')}</span>
                      ) : (
                        <span className="text-gray-400 font-medium">{r.budget_range || 'Awaiting Quote'}</span>
                      )}
                    </td>
                    <td className="py-3 px-3">
                      {getStatusBadge(r.status)}
                    </td>
                    <td className="py-3 px-3 text-gray-500 font-mono text-[11px]">
                      {r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenDetail(r)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8F6F0] hover:bg-[#DCE6DD] text-[#15372B] border border-[#DCE6DD] font-semibold text-xs transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-[#DCE6DD] flex items-center justify-between text-xs bg-[#F8F6F0]">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3.5 py-1.5 rounded-xl bg-white border border-[#DCE6DD] text-[#15372B] disabled:opacity-40 hover:bg-gray-50 cursor-pointer"
            >
              Previous
            </button>
            <span className="text-gray-600 font-semibold">Page {page} of {totalPages}</span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3.5 py-1.5 rounded-xl bg-white border border-[#DCE6DD] text-[#15372B] disabled:opacity-40 hover:bg-gray-50 cursor-pointer"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Request Detail & Workflow Drawer / Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 md:left-64 z-40 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
          <div className="bg-white border border-[#DCE6DD] w-full max-w-4xl max-h-[92vh] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl my-8 text-xs overflow-y-auto animate-fadeIn">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#DCE6DD] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-lg text-[#15372B]">
                    {selectedRequest.reference_number}
                  </span>
                  {getStatusBadge(selectedRequest.status)}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Submitted {new Date(selectedRequest.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
                </p>
              </div>
              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-[#15372B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid: Left Column Details, Right Column Management */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Requirements & Client */}
              <div className="space-y-4">
                {/* Customer Details Box */}
                <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-2">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <User className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Client Profile</span>
                  </h3>
                  <div className="space-y-1 text-gray-700">
                    <p><strong className="text-gray-500">Name:</strong> {selectedRequest.customer?.name || 'Walk-in Client'}</p>
                    <p><strong className="text-gray-500">Phone / WhatsApp:</strong> {selectedRequest.customer?.phone || '—'}</p>
                    <p><strong className="text-gray-500">Email:</strong> {selectedRequest.customer?.email || '—'}</p>
                    {selectedRequest.customer?.city && (
                      <p><strong className="text-gray-500">City / Destination:</strong> {selectedRequest.customer.city}</p>
                    )}
                  </div>
                </div>

                {/* Garment Requirements */}
                <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-2">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Design Specifications</span>
                  </h3>
                  <div className="space-y-1.5 text-gray-700">
                    <p><strong className="text-gray-500">Clothing Type:</strong> {selectedRequest.clothing_type}</p>
                    <p><strong className="text-gray-500">Occasion:</strong> {selectedRequest.occasion || '—'}</p>
                    <p><strong className="text-gray-500">Budget Preference:</strong> {selectedRequest.budget_range || '—'}</p>
                    <p><strong className="text-gray-500">Target Delivery:</strong> {selectedRequest.delivery_target || '—'}</p>
                    <p><strong className="text-gray-500">Fabric Preference:</strong> {selectedRequest.fabric_preference || '—'}</p>
                    {selectedRequest.design_description && (
                      <div className="pt-2 border-t border-[#DCE6DD]">
                        <p className="text-gray-500 font-semibold mb-1">Client Notes / Style Idea:</p>
                        <p className="bg-white p-2.5 rounded-xl text-gray-700 border border-[#DCE6DD] whitespace-pre-wrap leading-relaxed">
                          {selectedRequest.design_description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Measurements Box */}
                {selectedRequest.measurement_details && (
                  <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-2">
                    <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                      <FileText className="w-3.5 h-3.5 text-[#C5A04A]" />
                      <span>Custom Measurements</span>
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-[11px]">
                      {typeof selectedRequest.measurement_details === 'object' ? (
                        Object.entries(selectedRequest.measurement_details).map(([k, v]) => (
                          <div key={k} className="p-2 rounded-lg bg-white border border-[#DCE6DD]">
                            <span className="text-gray-500 uppercase tracking-wider block text-[9px]">{k.replace(/_/g, ' ')}</span>
                            <span className="text-[#15372B] font-mono font-bold">{String(v)}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-700">{String(selectedRequest.measurement_details)}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Reference Images Gallery */}
                {selectedRequest.images && selectedRequest.images.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-2">
                    <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                      <ImageIcon className="w-3.5 h-3.5 text-[#C5A04A]" />
                      <span>Attached Inspiration Sketches ({selectedRequest.images.length})</span>
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedRequest.images.map((img) => (
                        <a
                          key={img.id}
                          href={img.image_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-lg overflow-hidden border border-[#DCE6DD] hover:border-[#C5A04A] transition-colors"
                        >
                          <img
                            src={img.image_url}
                            alt="Reference"
                            className="w-full h-20 object-cover"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Workflow Control & Internal Notes */}
              <div className="space-y-4">
                {/* 11-Stage Status Updater */}
                <form onSubmit={handleUpdateStatus} className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-3">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <Clock className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Advance Atelier Stage</span>
                  </h3>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-semibold">Select Current Lifecycle Phase</label>
                    <select
                      value={statusUpdateVal}
                      onChange={(e) => setStatusUpdateVal(e.target.value)}
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] font-semibold"
                    >
                      {STATUS_LIST.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-gray-600 font-semibold">Agreed Quote (₹)</label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={quoteAmountVal}
                        onChange={(e) => setQuoteAmountVal(e.target.value)}
                        placeholder="e.g. 24000"
                        className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-gray-600 font-semibold">Est. Delivery Date</label>
                      <input
                        type="date"
                        value={estimatedDeliveryVal}
                        onChange={(e) => setEstimatedDeliveryVal(e.target.value)}
                        className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full py-2 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold transition-colors shadow-md disabled:opacity-50 cursor-pointer"
                  >
                    {actionLoading ? 'Updating...' : 'Save Stage & Details'}
                  </button>
                </form>

                {/* Internal Notes Log */}
                <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-3">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Internal Tailoring Notes & Discussion</span>
                  </h3>

                  <div className="bg-white p-3 rounded-xl max-h-44 overflow-y-auto font-mono text-[11px] text-gray-700 whitespace-pre-wrap leading-relaxed border border-[#DCE6DD]">
                    {selectedRequest.internal_notes || 'No internal notes added yet.'}
                  </div>

                  <form onSubmit={handleAddNote} className="space-y-2">
                    <textarea
                      rows={2}
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add timestamped note for cutting master, fabric sourcing..."
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] p-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                    />
                    <button
                      type="submit"
                      disabled={actionLoading || !newNote.trim()}
                      className="flex items-center justify-center gap-2 w-full py-1.5 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-semibold transition-colors disabled:opacity-40 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-[#C5A04A]" />
                      <span>Append Internal Note</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomRequestsPage;

