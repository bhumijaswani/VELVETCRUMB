import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-orange-100 text-orange-700',
  out_for_delivery: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-500',
};

export function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders').then(res => setOrders(res.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading orders..." />;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl font-bold text-cocoa-800 mb-8">My Orders</h1>
      {orders.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="font-display text-2xl text-cocoa-700 mb-2">No orders yet</h2>
          <p className="text-cocoa-400 mb-6">Your delicious orders will show up here!</p>
          <Link to="/menu" className="btn-primary">Start Ordering</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <Link key={order._id} to={`/orders/${order._id}`} className="card p-5 block hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold text-cocoa-800">Order #{order.orderNumber}</p>
                  <p className="text-sm text-cocoa-400 mt-1">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                  <p className="text-sm text-cocoa-500 mt-1">{order.items.length} item{order.items.length > 1 ? 's' : ''} · ₹{order.total.toLocaleString()}</p>
                </div>
                <span className={`badge ${STATUS_COLORS[order.status]} capitalize`}>{order.status.replace('_', ' ')}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    API.get(`/orders/${id}`).then(res => setOrder(res.data)).catch(() => navigate('/orders')).finally(() => setLoading(false));
  }, [id, navigate]);

  const handleCancel = async () => {
    if (!window.confirm('Cancel this order?')) return;
    setCancelling(true);
    try {
      const res = await API.put(`/orders/${id}/cancel`);
      setOrder(res.data);
      toast.success('Order cancelled');
    } catch (err) { toast.error(err.response?.data?.message || 'Cannot cancel'); }
    finally { setCancelling(false); }
  };

  if (loading) return <LoadingSpinner text="Loading order..." />;
  if (!order) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <button onClick={() => navigate('/orders')} className="text-sm text-cocoa-500 hover:text-cocoa-700 font-bold mb-6 flex items-center gap-1">← Back to Orders</button>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-cocoa-800">Order #{order.orderNumber}</h1>
          <p className="text-cocoa-400 text-sm mt-1">{new Date(order.createdAt).toLocaleString('en-IN')}</p>
        </div>
        <span className={`badge ${STATUS_COLORS[order.status]} capitalize`}>{order.status.replace('_', ' ')}</span>
      </div>

      <div className="card p-6 mb-4">
        <h2 className="font-display font-bold text-cocoa-800 mb-3">Items</h2>
        {order.items.map((item, i) => (
          <div key={i} className="flex items-center gap-3 py-2 border-b border-cream-200 last:border-0">
            {item.image && <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />}
            <div className="flex-1">
              <p className="font-bold text-cocoa-800 text-sm">{item.name}</p>
              <p className="text-xs text-cocoa-400">×{item.quantity} · ₹{item.price} each</p>
            </div>
            <p className="font-bold text-cocoa-700">₹{(item.price * item.quantity).toLocaleString()}</p>
          </div>
        ))}
        <div className="mt-3 pt-2 space-y-1 text-sm">
          <div className="flex justify-between text-cocoa-500"><span>Subtotal</span><span>₹{order.subtotal.toLocaleString()}</span></div>
          <div className="flex justify-between text-cocoa-500"><span>Delivery</span><span>{order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}</span></div>
          <div className="flex justify-between font-bold text-cocoa-800 text-base"><span>Total</span><span>₹{order.total.toLocaleString()}</span></div>
        </div>
      </div>

      <div className="card p-6 mb-4">
        <h2 className="font-display font-bold text-cocoa-800 mb-2">Delivery Address</h2>
        <p className="text-cocoa-600 text-sm">{order.deliveryAddress.name} · {order.deliveryAddress.phone}</p>
        <p className="text-cocoa-500 text-sm mt-1">{order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}</p>
      </div>

      {['pending', 'confirmed'].includes(order.status) && (
        <button onClick={handleCancel} disabled={cancelling} className="w-full py-3 rounded-xl border-2 border-rose-400 text-rose-500 font-bold hover:bg-rose-50 transition-colors disabled:opacity-50">
          {cancelling ? 'Cancelling...' : 'Cancel Order'}
        </button>
      )}
    </div>
  );
}

export default OrdersPage;
