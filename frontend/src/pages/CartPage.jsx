import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { cart, subtotal, deliveryCharge, total, updateQuantity, removeFromCart, loading } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleRemove = async (productId, name) => {
    await removeFromCart(productId);
    toast.success(`${name} removed`);
  };

  if (!cart?.items?.length) return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-7xl mb-6">🛒</div>
      <h2 className="font-display text-3xl font-bold text-cocoa-800 mb-3">Your cart is empty</h2>
      <p className="text-cocoa-400 mb-8">Looks like you haven't added anything yet.</p>
      <Link to="/menu" className="btn-primary">Browse Menu</Link>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-4xl font-bold text-cocoa-800 mb-8">Your Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map(item => (
            <div key={item.product?._id} className="card p-4 flex gap-4 items-center">
              <img src={item.product?.image || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200'}
                alt={item.product?.name} className="w-20 h-20 object-cover rounded-xl flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-cocoa-800 truncate">{item.product?.name}</h3>
                <p className="text-cocoa-500 text-sm capitalize">{item.product?.category}</p>
                <p className="font-bold text-cocoa-700 mt-1">₹{item.product?.price}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button onClick={() => handleRemove(item.product._id, item.product.name)}
                  className="text-rose-400 hover:text-rose-600 text-sm">✕ Remove</button>
                <div className="flex items-center border border-cocoa-200 rounded-full overflow-hidden">
                  <button onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                    className="px-3 py-1 hover:bg-cream-100 font-bold text-cocoa-600 text-sm">−</button>
                  <span className="px-3 font-bold text-cocoa-800 text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                    className="px-3 py-1 hover:bg-cream-100 font-bold text-cocoa-600 text-sm">+</button>
                </div>
                <p className="font-bold text-cocoa-800 text-sm">₹{(item.product?.price * item.quantity).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="font-display font-bold text-cocoa-800 text-xl mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-cocoa-600">
                <span>Subtotal</span><span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-cocoa-600">
                <span>Delivery</span>
                <span className={deliveryCharge === 0 ? 'text-green-600 font-bold' : ''}>
                  {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                </span>
              </div>
              {deliveryCharge > 0 && (
                <p className="text-xs text-cocoa-400">Add ₹{500 - subtotal} more for free delivery</p>
              )}
              <hr className="border-cream-200 my-2" />
              <div className="flex justify-between font-bold text-cocoa-800 text-base">
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            {user ? (
              <button onClick={() => navigate('/checkout')} className="btn-primary w-full">Proceed to Checkout →</button>
            ) : (
              <Link to="/login" className="btn-primary w-full block text-center">Login to Checkout</Link>
            )}
            <Link to="/menu" className="block text-center text-sm text-cocoa-500 hover:text-cocoa-700 mt-3">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
