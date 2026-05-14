import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import API from '../utils/api';

const STATUS_STEPS = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered'];

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    API.get(`/orders/${id}`).then(res => setOrder(res.data)).catch(console.error);
  }, [id]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="text-7xl mb-6 animate-bounce">🎉</div>
      <h1 className="font-display text-4xl font-bold text-cocoa-800 mb-3">Order Placed!</h1>
      <p className="text-cocoa-500 mb-2">Thank you for ordering from VelvetCrumb</p>
      {order && <p className="font-bold text-cocoa-700 mb-8">Order #{order.orderNumber}</p>}

      {order && (
        <div className="card p-6 text-left mb-8">
          <h2 className="font-display font-bold text-cocoa-800 text-lg mb-4">Order Details</h2>
          {order.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm py-2 border-b border-cream-200 last:border-0">
              <span className="text-cocoa-700">{item.name} ×{item.quantity}</span>
              <span className="font-bold text-cocoa-800">₹{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-cocoa-800 mt-3 pt-2">
            <span>Total Paid</span><span>₹{order.total.toLocaleString()}</span>
          </div>
          <div className="mt-4 p-3 bg-cream-100 rounded-xl text-sm text-cocoa-600">
            <p>📍 Delivery to: <strong>{order.deliveryAddress.street}, {order.deliveryAddress.city}</strong></p>
            <p className="mt-1">⏱ Estimated delivery: <strong>within 2 hours</strong></p>
          </div>

          {/* Status tracker */}
          <div className="mt-6">
            <h3 className="font-display font-bold text-cocoa-700 mb-3 text-sm">Order Status</h3>
            <div className="flex items-center justify-between">
              {STATUS_STEPS.map((step, i) => {
                const current = STATUS_STEPS.indexOf(order.status);
                const done = i <= current;
                return (
                  <div key={step} className="flex flex-col items-center flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${done ? 'bg-cocoa-700 text-cream-100' : 'bg-cream-200 text-cocoa-400'}`}>
                      {done ? '✓' : i + 1}
                    </div>
                    <p className="text-xs text-cocoa-500 mt-1 capitalize text-center hidden sm:block">{step.replace('_', ' ')}</p>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className="absolute" style={{ display: 'none' }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-3 justify-center">
        <Link to="/orders" className="btn-primary">View My Orders</Link>
        <Link to="/menu" className="btn-secondary">Order More 🎂</Link>
      </div>
    </div>
  );
}
