import React, { useState, useEffect, useCallback } from 'react';
import adminOrderService from '../services/adminOrderService';
import adminProductService from '../services/adminProductService';
import {
  Scissors,
  Search,
  Filter,
  Eye,
  Check,
  X,
  Truck,
  User,
  Calendar,
  IndianRupee,
  Package,
  Clock,
  Plus,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

const ORDER_STATUS_LIST = [
  'Pending',
  'Confirmed',
  'In Production',
  'Quality Check',
  'Ready to Ship',
  'Dispatched',
  'Delivered',
  'Cancelled'
];

const STITCHING_STAGES = [
  'Measurements Finalized',
  'Fabric Procured',
  'Pattern Cutting',
  'Hand Embroidery & Zardozi',
  'Assembly & Master Stitching',
  'Trial & Quality Inspection',
  'Finished, Pressed & Packaged'
];

export const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Filters & Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected Order Drawer / Modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderStatusVal, setOrderStatusVal] = useState('');
  const [stitchingStageVal, setStitchingStageVal] = useState('');
  const [stitchingNotesVal, setStitchingNotesVal] = useState('');
  const [trackingNumberVal, setTrackingNumberVal] = useState('');
  const [trackingUrlVal, setTrackingUrlVal] = useState('');
  const [deliveryDateVal, setDeliveryDateVal] = useState('');

  // Create Order Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [productsList, setProductsList] = useState([]);
  const [newOrderForm, setNewOrderForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    shipping_address: '',
    product_id: '',
    product_title: '',
    quantity: 1,
    unit_price: '',
    stitching_stage: STITCHING_STAGES[0],
    delivery_date: '',
    order_notes: ''
  });

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page,
        limit: 10,
        status: selectedStatus || undefined,
        search: searchTerm.trim() || undefined
      };

      const res = await adminOrderService.getOrders(params);
      if (res && res.success) {
        setOrders(res.data?.orders || []);
        setTotalPages(res.data?.pagination?.totalPages || 1);
        setTotalCount(res.data?.pagination?.total || 0);
      } else {
        throw new Error(res?.message || 'Failed to load orders');
      }
    } catch (err) {
      setError(err.message || 'Error fetching orders');
    } finally {
      setLoading(false);
    }
  }, [page, selectedStatus, searchTerm]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const showNotification = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const handleOpenDetail = async (orderSummary) => {
    try {
      setActionLoading(true);
      const res = await adminOrderService.getOrderById(orderSummary.id);
      if (res && res.success && res.data) {
        const o = res.data;
        setSelectedOrder(o);
        setOrderStatusVal(o.status || 'Confirmed');
        setStitchingStageVal(o.stitching_stage || STITCHING_STAGES[0]);
        setStitchingNotesVal(o.stitching_notes || '');
        setTrackingNumberVal(o.tracking_number || '');
        setTrackingUrlVal(o.tracking_url || '');
        setDeliveryDateVal(o.delivery_date ? o.delivery_date.split('T')[0] : '');
      } else {
        setSelectedOrder(orderSummary);
      }
    } catch (err) {
      setSelectedOrder(orderSummary);
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateStatusAndStage = async (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    try {
      setActionLoading(true);
      const res = await adminOrderService.updateOrderStatus(selectedOrder.id, {
        status: orderStatusVal,
        stitching_stage: stitchingStageVal,
        stitching_notes: stitchingNotesVal,
        delivery_date: deliveryDateVal || null
      });

      if (res && res.success) {
        showNotification(`Order #${selectedOrder.order_number} status updated.`);
        setSelectedOrder(res.data);
        fetchOrders();
      }
    } catch (err) {
      alert(err.message || 'Failed to update order status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateTracking = async (e) => {
    e.preventDefault();
    if (!selectedOrder) return;
    try {
      setActionLoading(true);
      const res = await adminOrderService.updateTracking(selectedOrder.id, {
        tracking_number: trackingNumberVal,
        tracking_url: trackingUrlVal,
        delivery_date: deliveryDateVal || null
      });

      if (res && res.success) {
        showNotification(`Shipment tracking updated for #${selectedOrder.order_number}.`);
        setSelectedOrder(res.data);
        fetchOrders();
      }
    } catch (err) {
      alert(err.message || 'Failed to update tracking');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenCreateModal = async () => {
    try {
      const prodRes = await adminProductService.getProducts({ limit: 50 });
      if (prodRes && prodRes.success) {
        setProductsList(prodRes.data?.products || []);
      }
    } catch (e) {
      console.error(e);
    }
    setShowCreateModal(true);
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    try {
      setActionLoading(true);
      const payload = {
        customer_name: newOrderForm.customer_name,
        customer_phone: newOrderForm.customer_phone,
        customer_email: newOrderForm.customer_email,
        shipping_address: newOrderForm.shipping_address,
        order_type: 'Bespoke Order',
        stitching_stage: newOrderForm.stitching_stage,
        delivery_date: newOrderForm.delivery_date || null,
        order_notes: newOrderForm.order_notes,
        items: [
          {
            product_id: newOrderForm.product_id ? parseInt(newOrderForm.product_id, 10) : null,
            product_title: newOrderForm.product_title || 'Bespoke Crafted Garment',
            quantity: parseInt(newOrderForm.quantity, 10) || 1,
            unit_price: parseFloat(newOrderForm.unit_price) || 0
          }
        ]
      };

      const res = await adminOrderService.createOrder(payload);
      if (res && res.success) {
        showNotification(`Order #${res.data?.order_number} created successfully.`);
        setShowCreateModal(false);
        fetchOrders();
      }
    } catch (err) {
      alert(err.message || 'Failed to create order');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      'Pending': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      'Confirmed': 'bg-blue-500/15 text-blue-300 border-blue-500/30',
      'In Production': 'bg-teal-500/15 text-teal-300 border-teal-500/30',
      'Quality Check': 'bg-purple-500/15 text-purple-300 border-purple-500/30',
      'Ready to Ship': 'bg-lime-500/15 text-lime-300 border-lime-500/30',
      'Dispatched': 'bg-sky-500/15 text-sky-300 border-sky-500/30',
      'Delivered': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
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
      <div className="bg-gradient-to-r from-[#15372B] via-[#10271F] to-[#15372B] p-6 rounded-3xl border border-[#10271F]/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#C5A04A] text-xs font-mono uppercase tracking-widest font-semibold">
            <Scissors className="w-4 h-4" />
            <span>Module 3 • Atelier Production</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-serif">Orders & Tailoring Workflow</h1>
          <p className="text-xs text-[#DCE6DD]/80 mt-0.5">
            Track bespoke garment assembly, cutting, embroidery, trial fittings, packaging & delivery
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenCreateModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-[#10271F] bg-[#C5A04A] hover:bg-[#b59240] transition-colors shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Atelier Order</span>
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

      {/* Filter Tabs */}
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
          All Orders ({totalCount})
        </button>
        {ORDER_STATUS_LIST.map((st) => (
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
            placeholder="Search by order number (e.g. GB-ORD-), client name, tracking #..."
            className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] pl-9 pr-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A] focus:bg-white placeholder-gray-400"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-[#DCE6DD] rounded-3xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#DCE6DD] flex items-center justify-between text-xs text-gray-500 bg-[#F8F6F0]">
          <span className="font-medium text-[#15372B]">Displaying {orders.length} orders</span>
          <span>Page {page} of {totalPages}</span>
        </div>

        {loading ? (
          <div className="py-20 text-center space-y-3">
            <RefreshCw className="w-6 h-6 mx-auto text-[#15372B] animate-spin" />
            <p className="text-xs text-[#15372B] font-medium">Loading atelier orders...</p>
          </div>
        ) : error ? (
          <div className="py-16 text-center text-rose-600 space-y-2">
            <p className="text-xs">{error}</p>
            <button onClick={fetchOrders} className="text-xs underline text-[#15372B] font-bold">Retry</button>
          </div>
        ) : orders.length === 0 ? (
          <div className="py-20 text-center text-gray-400 space-y-2">
            <Scissors className="w-8 h-8 mx-auto opacity-40 text-gray-300" />
            <p className="text-xs">No active orders found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCE6DD] text-[#15372B]/70 uppercase tracking-wider font-mono text-[10px] bg-[#F8F6F0]">
                  <th className="py-3 px-4 font-bold">Order #</th>
                  <th className="py-3 px-3 font-bold">Client</th>
                  <th className="py-3 px-3 font-bold">Stitching Phase</th>
                  <th className="py-3 px-3 font-bold">Status</th>
                  <th className="py-3 px-3 font-bold">Target Delivery</th>
                  <th className="py-3 px-3 font-bold text-right">Total</th>
                  <th className="py-3 px-4 font-bold text-right">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE6DD]/60">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#F8F6F0]/60 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#15372B]">
                      {o.order_number}
                    </td>
                    <td className="py-3 px-3">
                      <p className="font-semibold text-[#15372B]">{o.customer?.name || 'Walk-in Client'}</p>
                      <p className="text-[10px] text-gray-500">{o.customer?.phone || o.customer?.email || '—'}</p>
                    </td>
                    <td className="py-3 px-3">
                      <span className="text-[11px] bg-[#F8F6F0] px-2.5 py-1 rounded-lg border border-[#DCE6DD] text-[#15372B] font-medium">
                        {o.stitching_stage || 'Not Assigned'}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      {getStatusBadge(o.status)}
                    </td>
                    <td className="py-3 px-3 text-gray-500 font-mono text-[11px]">
                      {o.delivery_date ? new Date(o.delivery_date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-[#15372B]">
                      ₹{Number(o.total_amount).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleOpenDetail(o)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8F6F0] hover:bg-[#DCE6DD] text-[#15372B] border border-[#DCE6DD] font-semibold text-xs transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Manage</span>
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

      {/* Order Detail & Stitching Lifecycle Drawer / Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 md:left-64 z-40 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
          <div className="bg-white border border-[#DCE6DD] w-full max-w-4xl max-h-[92vh] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl my-8 text-xs overflow-y-auto animate-fadeIn">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#DCE6DD] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-lg text-[#15372B]">
                    {selectedOrder.order_number}
                  </span>
                  {getStatusBadge(selectedOrder.status)}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Ordered on {new Date(selectedOrder.created_at).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-[#15372B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Garments & Customer Info */}
              <div className="space-y-4">
                {/* Client Profile */}
                <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-2">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <User className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Client & Delivery Address</span>
                  </h3>
                  <div className="space-y-1 text-gray-700">
                    <p><strong className="text-gray-500">Client:</strong> {selectedOrder.customer?.name || 'Walk-in Client'}</p>
                    <p><strong className="text-gray-500">Contact:</strong> {selectedOrder.customer?.phone || selectedOrder.customer?.email || '—'}</p>
                    <p><strong className="text-gray-500">Shipping Address:</strong> {selectedOrder.shipping_address || 'Studio Collection'}</p>
                  </div>
                </div>

                {/* Ordered Garments */}
                <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-2">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <Package className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Garments to be Tailored ({selectedOrder.items?.length || 0})</span>
                  </h3>
                  <div className="space-y-2">
                    {selectedOrder.items?.map((item) => (
                      <div key={item.id} className="p-3 rounded-xl bg-white border border-[#DCE6DD] flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-[#15372B]">{item.product_title}</p>
                          <p className="text-[10px] text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <div className="text-right font-mono text-[#15372B] font-bold">
                          ₹{Number(item.total_price || item.unit_price).toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#DCE6DD] flex items-center justify-between font-mono font-bold text-[#15372B]">
                    <span>Total Amount</span>
                    <span className="text-[#15372B] text-sm">₹{Number(selectedOrder.total_amount).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Stitching Lifecycle & Tracking */}
              <div className="space-y-4">
                {/* Stitching Stage Advance Form */}
                <form onSubmit={handleUpdateStatusAndStage} className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-3">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <Scissors className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Atelier Stitching Progress</span>
                  </h3>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-semibold">Order Overall Status</label>
                    <select
                      value={orderStatusVal}
                      onChange={(e) => setOrderStatusVal(e.target.value)}
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] font-semibold"
                    >
                      {ORDER_STATUS_LIST.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-semibold">Live Stitching Stage</label>
                    <select
                      value={stitchingStageVal}
                      onChange={(e) => setStitchingStageVal(e.target.value)}
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] font-semibold"
                    >
                      {STITCHING_STAGES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-semibold">Target Delivery Date</label>
                    <input
                      type="date"
                      value={deliveryDateVal}
                      onChange={(e) => setDeliveryDateVal(e.target.value)}
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-semibold">Stitching Notes / Cutting Instructions</label>
                    <textarea
                      rows={2}
                      value={stitchingNotesVal}
                      onChange={(e) => setStitchingNotesVal(e.target.value)}
                      placeholder="e.g. Extra 2-inch margin inside for alteration, raw silk lining..."
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] p-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full py-2 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-bold transition-colors shadow-md disabled:opacity-50 cursor-pointer"
                  >
                    {actionLoading ? 'Saving...' : 'Update Stitching Progress'}
                  </button>
                </form>

                {/* Shipment Tracking Card */}
                <form onSubmit={handleUpdateTracking} className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-3">
                  <h3 className="font-bold text-[#15372B] flex items-center gap-1.5 text-xs">
                    <Truck className="w-3.5 h-3.5 text-[#C5A04A]" />
                    <span>Courier & Dispatch Tracking</span>
                  </h3>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-semibold">Tracking Number / AWB</label>
                    <input
                      type="text"
                      value={trackingNumberVal}
                      onChange={(e) => setTrackingNumberVal(e.target.value)}
                      placeholder="e.g. BLUEDART-894729103"
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A] font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-gray-600 font-semibold">Tracking URL</label>
                    <input
                      type="url"
                      value={trackingUrlVal}
                      onChange={(e) => setTrackingUrlVal(e.target.value)}
                      placeholder="https://track.bluedart.com/..."
                      className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="w-full py-2 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {actionLoading ? 'Saving...' : 'Save Tracking & Mark Dispatched'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manual Order Creation Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 md:left-64 z-40 bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
          <div className="bg-white border border-[#DCE6DD] w-full max-w-xl max-h-[90vh] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl my-8 text-xs overflow-y-auto animate-fadeIn">
            <div className="flex items-center justify-between border-b border-[#DCE6DD] pb-3">
              <h2 className="text-base font-bold text-[#15372B] flex items-center gap-2 font-serif">
                <Scissors className="w-4 h-4 text-[#C5A04A]" />
                <span>Create New Atelier Order</span>
              </h2>
              <button onClick={() => setShowCreateModal(false)} className="p-1 text-gray-400 hover:text-[#15372B] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.customer_name}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, customer_name: e.target.value })}
                    placeholder="e.g. Smt. Gayatri Devi"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Phone / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    value={newOrderForm.customer_phone}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, customer_phone: e.target.value })}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-gray-700 font-semibold">Client Email</label>
                <input
                  type="email"
                  value={newOrderForm.customer_email}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, customer_email: e.target.value })}
                  placeholder="e.g. client@example.com"
                  className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-700 font-semibold">Shipping / Delivery Address</label>
                <textarea
                  rows={2}
                  value={newOrderForm.shipping_address}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, shipping_address: e.target.value })}
                  placeholder="Studio Collection or Client Doorstep Address..."
                  className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                />
              </div>

              {/* Garment Selector */}
              <div className="p-3.5 rounded-2xl bg-[#F8F6F0] border border-[#DCE6DD] space-y-3">
                <p className="text-[11px] font-bold text-[#15372B] uppercase tracking-wider">Garment Item</p>
                <div className="space-y-2">
                  <select
                    value={newOrderForm.product_id}
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      const matchedProd = productsList.find(p => String(p.id) === selectedId);
                      setNewOrderForm({
                        ...newOrderForm,
                        product_id: selectedId,
                        product_title: matchedProd ? (matchedProd.name || matchedProd.title) : newOrderForm.product_title,
                        unit_price: matchedProd ? (matchedProd.starting_price || matchedProd.price || 0) : newOrderForm.unit_price
                      });
                    }}
                    className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-[#C5A04A]"
                  >
                    <option value="">-- Choose from Catalog or Type Custom --</option>
                    {productsList.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name || p.title} (₹{Number(p.starting_price || p.price || 0).toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-gray-500 font-semibold">Garment Title</label>
                      <input
                        type="text"
                        value={newOrderForm.product_title}
                        onChange={(e) => setNewOrderForm({ ...newOrderForm, product_title: e.target.value })}
                        placeholder="Custom Garment Name"
                        className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-2.5 py-1.5 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 font-semibold">Amount (₹)</label>
                      <input
                        type="number"
                        min="0"
                        value={newOrderForm.unit_price}
                        onChange={(e) => setNewOrderForm({ ...newOrderForm, unit_price: e.target.value })}
                        className="w-full bg-white border border-[#DCE6DD] text-[#15372B] px-2.5 py-1.5 rounded-xl text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Initial Stitching Stage</label>
                  <select
                    value={newOrderForm.stitching_stage}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, stitching_stage: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                  >
                    {STITCHING_STAGES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-gray-700 font-semibold">Promised Delivery Date</label>
                  <input
                    type="date"
                    value={newOrderForm.delivery_date}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, delivery_date: e.target.value })}
                    className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-gray-700 font-semibold">Order Notes</label>
                <textarea
                  rows={2}
                  value={newOrderForm.order_notes}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, order_notes: e.target.value })}
                  placeholder="Fabric swatches provided, custom neckline request, etc."
                  className="w-full bg-[#F8F6F0] border border-[#DCE6DD] text-[#15372B] px-3 py-2 rounded-xl focus:outline-none focus:border-[#C5A04A]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl bg-[#F8F6F0] hover:bg-[#DCE6DD] text-gray-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-5 py-2 rounded-xl bg-[#15372B] hover:bg-[#10271F] text-white text-xs font-bold transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {actionLoading ? 'Creating...' : 'Create Atelier Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersPage;

