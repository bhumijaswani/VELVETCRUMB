import { useState, useEffect } from 'react';
import API from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  preparing: 'bg-orange-100 text-orange-700 border-orange-200',
  out_for_delivery: 'bg-purple-100 text-purple-700 border-purple-200',
  delivered: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-500 border-red-200',
};

function OrderDetailModal({ order, onClose, onUpdated }) {
  const [status, setStatus] = useState(order.status);
  const [updating, setUpdating] = useState(false);

  const handleStatusUpdate = async () => {
    if (status === order.status) { onClose(); return; }
    setUpdating(true);
    try {
      await API.put(`/admin/orders/${order._id}/status`, { status });
      toast.success('Order status updated!');
      onUpdated();
    } catch { toast.error('Update failed'); }
    finally { setUpdating(false); }
  };

  return (
    <div className="fixed inset-0 bg-cocoa-900/60 flex items-center justify-center z-50 px-4 py-8 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg animate-fade-up">
        <div className="flex items-center justify-between p-6 border-b border-cream-200">
          <div>
            <h2 className="font-display font-bold text-cocoa-800 text-lg">Order #{order.orderNumber}</h2>
            <p className="text-xs text-cocoa-400 mt-0.5">{new Date(order.createdAt).toLocaleString('en-IN')}</p>
          </div>
          <button onClick={onClose} className="text-cocoa-400 hover:text-cocoa-700 text-xl font-bold">✕</button>
        </div>

        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {/* Customer */}
          <div className="bg-cream-100 rounded-xl p-4">
            <p className="text-xs font-bold text-cocoa-500 uppercase tracking-wide mb-1">Customer</p>
            <p className="font-bold text-cocoa-800">{order.user?.name || 'N/A'}</p>
            <p className="text-sm text-cocoa-500">{order.user?.email}</p>
          </div>

          {/* Delivery Address */}
          <div className="bg-cream-100 rounded-xl p-4">
            <p className="text-xs font-bold text-cocoa-500 uppercase tracking-wide mb-1">Delivery Address</p>
            <p className="font-bold text-cocoa-800">{order.deliveryAddress.name} · {order.deliveryAddress.phone}</p>
            <p className="text-sm text-cocoa-500">{order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}</p>
          </div>

          {/* Items */}
          <div>
            <p className="text-xs font-bold text-cocoa-500 uppercase tracking-wide mb-2">Order Items</p>
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-cream-200 last:border-0">
                {item.image && <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg" />}
                <div className="flex-1">
                  <p className="font-bold text-cocoa-800 text-sm">{item.name}</p>
                  <p className="text-xs text-cocoa-400">×{item.quantity} · ₹{item.price} each</p>
                </div>
                <p className="font-bold text-cocoa-700 text-sm">₹{(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div className="bg-cream-50 rounded-xl p-4 space-y-1 text-sm">
            <div className="flex justify-between text-cocoa-500"><span>Subtotal</span><span>₹{order.subtotal?.toLocaleString()}</span></div>
            <div className="flex justify-between text-cocoa-500"><span>Delivery</span><span>{order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}</span></div>
            <div className="flex justify-between font-bold text-cocoa-800 text-base pt-1 border-t border-cream-200"><span>Total</span><span>₹{order.total.toLocaleString()}</span></div>
          </div>

          {/* Payment */}
          <div className="flex gap-4 text-sm">
            <div className="bg-cream-100 rounded-xl p-3 flex-1">
              <p className="text-xs text-cocoa-400 mb-1">Payment Method</p>
              <p className="font-bold text-cocoa-700 capitalize">{order.paymentMethod === 'cod' ? '💵 Cash on Delivery' : '💳 Online'}</p>
            </div>
            <div className="bg-cream-100 rounded-xl p-3 flex-1">
              <p className="text-xs text-cocoa-400 mb-1">Payment Status</p>
              <p className={`font-bold capitalize ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-yellow-600'}`}>{order.paymentStatus}</p>
            </div>
          </div>

          {/* Update Status */}
          <div>
            <label className="block text-xs font-bold text-cocoa-500 uppercase tracking-wide mb-2">Update Order Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)} className="input-field capitalize">
              {STATUS_OPTIONS.map(s => (
                <option key={s} value={s} className="capitalize">{s.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-6 border-t border-cream-200 flex justify-end gap-3">
          <button onClick={onClose} className="btn-secondary">Close</button>
          <button onClick={handleStatusUpdate} disabled={updating} className="btn-primary flex items-center gap-2 disabled:opacity-50">
            {updating ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
            {updating ? 'Updating...' : 'Save Status'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 15 });
    if (statusFilter !== 'all') params.set('status', statusFilter);
    API.get(`/admin/orders?${params}`)
      .then(res => { setOrders(res.data.orders); setTotal(res.data.total); setPages(res.data.pages); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, [page, statusFilter]);

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <p className="font-accent text-xl text-cocoa-400">manage</p>
        <h1 className="font-display text-4xl font-bold text-cocoa-800">Orders</h1>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['all', ...STATUS_OPTIONS].map(s => (
          <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }}
            className={`px-4 py-2 rounded-full text-sm font-bold capitalize transition-all ${statusFilter === s ? 'bg-cocoa-700 text-cream-100' : 'bg-white text-cocoa-500 border border-cocoa-200 hover:border-cocoa-400'}`}>
            {s.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-cream-200">
          <p className="text-sm text-cocoa-500 font-bold">{total} order{total !== 1 ? 's' : ''}</p>
        </div>

        {loading ? <LoadingSpinner /> : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-cream-100">
                  <tr>
                    {['Order #', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', ''].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-bold text-cocoa-600 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {orders.map(order => (
                    <tr key={order._id} className="hover:bg-cream-50 transition-colors">
                      <td className="px-4 py-3 font-bold text-cocoa-800">{order.orderNumber}</td>
                      <td className="px-4 py-3">
                        <p className="font-bold text-cocoa-700">{order.user?.name || 'N/A'}</p>
                        <p className="text-xs text-cocoa-400">{order.user?.email}</p>
                      </td>
                      <td className="px-4 py-3 text-cocoa-600">{order.items.length}</td>
                      <td className="px-4 py-3 font-bold text-cocoa-700">₹{order.total.toLocaleString()}</td>
                      <td className="px-4 py-3 text-cocoa-500 capitalize">{order.paymentMethod?.toUpperCase()}</td>
                      <td className="px-4 py-3">
                        <span className={`badge capitalize border ${STATUS_COLORS[order.status]}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-cocoa-400 whitespace-nowrap">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => setSelectedOrder(order)}
                          className="text-xs font-bold text-cocoa-600 hover:text-cocoa-800 px-3 py-1 border border-cocoa-200 rounded-full hover:border-cocoa-400 transition-colors whitespace-nowrap">
                          View / Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {orders.length === 0 && <p className="text-center py-10 text-cocoa-400">No orders found</p>}
            </div>

            {pages > 1 && (
              <div className="p-4 border-t border-cream-200 flex justify-center gap-2">
                {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-full text-sm font-bold transition-colors ${page === p ? 'bg-cocoa-700 text-cream-100' : 'bg-cream-100 text-cocoa-600 hover:bg-cream-200'}`}>
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {selectedOrder && (
        <OrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onUpdated={() => { setSelectedOrder(null); fetchOrders(); }}
        />
      )}
    </div>
  );
}
