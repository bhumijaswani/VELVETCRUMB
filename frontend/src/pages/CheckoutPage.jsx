import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { cart, subtotal, deliveryCharge, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    pincode: user?.address?.pincode || '',
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.street || !form.city || !form.state || !form.pincode) {
      toast.error('Please fill all address fields');
      return;
    }
    setLoading(true);
    try {
      const res = await API.post('/orders', {
        deliveryAddress: form,
        paymentMethod,
        notes: '',
      });
      toast.success('Order placed successfully! 🎉');
      navigate(`/order-success/${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cart?.items?.length) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-4xl font-bold text-cocoa-800 mb-8">Checkout</h1>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Delivery Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h2 className="font-display font-bold text-cocoa-800 text-xl mb-4">Delivery Address</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-cocoa-700 mb-1">Full Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Your name" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cocoa-700 mb-1">Phone *</label>
                  <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="10-digit number" required />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-cocoa-700 mb-1">Street Address *</label>
                  <input name="street" value={form.street} onChange={handleChange} className="input-field" placeholder="House/flat, street name" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cocoa-700 mb-1">City *</label>
                  <input name="city" value={form.city} onChange={handleChange} className="input-field" placeholder="City" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cocoa-700 mb-1">State *</label>
                  <input name="state" value={form.state} onChange={handleChange} className="input-field" placeholder="State" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-cocoa-700 mb-1">Pincode *</label>
                  <input name="pincode" value={form.pincode} onChange={handleChange} className="input-field" placeholder="6-digit pincode" required />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="card p-6">
              <h2 className="font-display font-bold text-cocoa-800 text-xl mb-4">Payment Method</h2>
              <div className="space-y-3">
                {[
                  { value: 'cod', label: '💵 Cash on Delivery', desc: 'Pay when your order arrives' },
                  { value: 'online', label: '💳 Pay Online', desc: 'UPI, Card, Net Banking (demo)' },
                ].map(opt => (
                  <label key={opt.value} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === opt.value ? 'border-cocoa-600 bg-cream-100' : 'border-cream-200 hover:border-cocoa-300'}`}>
                    <input type="radio" name="payment" value={opt.value} checked={paymentMethod === opt.value}
                      onChange={() => setPaymentMethod(opt.value)} className="accent-cocoa-600" />
                    <div>
                      <p className="font-bold text-cocoa-800 text-sm">{opt.label}</p>
                      <p className="text-xs text-cocoa-400">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="font-display font-bold text-cocoa-800 text-xl mb-4">Your Order</h2>
              <div className="space-y-2 mb-4">
                {cart.items.map(item => (
                  <div key={item.product?._id} className="flex justify-between text-sm text-cocoa-600">
                    <span className="truncate mr-2">{item.product?.name} ×{item.quantity}</span>
                    <span className="font-bold whitespace-nowrap">₹{(item.product?.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <hr className="border-cream-200 mb-3" />
              <div className="space-y-1 text-sm mb-4">
                <div className="flex justify-between text-cocoa-600"><span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
                <div className="flex justify-between text-cocoa-600">
                  <span>Delivery</span>
                  <span className={deliveryCharge === 0 ? 'text-green-600 font-bold' : ''}>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
                </div>
                <hr className="border-cream-200 my-2" />
                <div className="flex justify-between font-bold text-cocoa-800 text-base"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : '🎉'}
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
