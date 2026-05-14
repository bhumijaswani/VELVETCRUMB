import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => navigate('/menu'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAdd = async () => {
    if (!user) { navigate('/login'); return; }
    setAdding(true);
    try {
      await addToCart(product._id, qty);
      toast.success(`${qty}x ${product.name} added to cart!`);
    } catch { toast.error('Failed to add to cart'); }
    finally { setAdding(false); }
  };

  if (loading) return <LoadingSpinner text="Loading product..." />;
  if (!product) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-cocoa-500 hover:text-cocoa-700 mb-6 text-sm font-bold">
        ← Back
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="rounded-2xl overflow-hidden shadow-lg aspect-square">
          <img src={product.image || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600'}
            alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <div className="flex gap-2 mb-3">
            <span className="badge bg-cream-200 text-cocoa-600 capitalize">{product.category}</span>
            {product.isFeatured && <span className="badge bg-gold-300 text-cocoa-800">⭐ Featured</span>}
            {!product.isAvailable && <span className="badge bg-rose-100 text-rose-500">Unavailable</span>}
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-cocoa-800 mb-3">{product.name}</h1>
          <p className="text-cocoa-500 leading-relaxed mb-4">{product.description}</p>

          <div className="flex gap-4 text-sm text-cocoa-400 mb-6">
            {product.weight && <span>⚖️ {product.weight}</span>}
            {product.servings > 1 && <span>👥 Serves {product.servings}</span>}
          </div>

          {product.ingredients?.length > 0 && (
            <div className="mb-6">
              <h3 className="font-display font-bold text-cocoa-700 mb-2">Ingredients</h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map(i => (
                  <span key={i} className="badge bg-cream-200 text-cocoa-600 text-xs normal-case">{i}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center gap-4 mb-6">
            <span className="font-display font-bold text-cocoa-800 text-3xl">₹{product.price}</span>
            {product.deliveryCharge === 0 && <span className="text-xs text-green-600 font-bold">FREE delivery above ₹500</span>}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center border-2 border-cocoa-200 rounded-full overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-4 py-2 hover:bg-cream-100 font-bold text-lg text-cocoa-600">−</button>
              <span className="px-4 font-bold text-cocoa-800">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-4 py-2 hover:bg-cream-100 font-bold text-lg text-cocoa-600">+</button>
            </div>
            <button onClick={handleAdd} disabled={adding || !product.isAvailable}
              className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50">
              {adding ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : '🛒'}
              {product.isAvailable ? 'Add to Cart' : 'Unavailable'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
