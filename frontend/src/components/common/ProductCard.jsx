import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    try {
      await addToCart(product._id);
      toast.success(`${product.name} added to cart!`);
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  return (
    <div className="card group overflow-hidden animate-fade-up">
      <Link to={`/product/${product._id}`}>
        <div className="relative overflow-hidden h-52">
          <img
            src={product.image || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.isFeatured && (
            <span className="absolute top-3 left-3 badge bg-gold-400 text-cocoa-800">⭐ Featured</span>
          )}
          <span className="absolute top-3 right-3 badge bg-cocoa-700 text-cream-100 capitalize">{product.category}</span>
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="font-display font-bold text-cocoa-800 text-lg leading-tight hover:text-cocoa-600 transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        <p className="text-sm text-cocoa-500 mt-1 line-clamp-2 leading-relaxed">{product.description}</p>
        {product.weight && <p className="text-xs text-cocoa-400 mt-1">{product.weight}{product.servings > 1 ? ` · Serves ${product.servings}` : ''}</p>}
        <div className="flex items-center justify-between mt-4">
          <span className="font-display font-bold text-cocoa-700 text-xl">₹{product.price}</span>
          <button onClick={handleAddToCart} className="btn-primary text-sm py-2 px-4 flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
