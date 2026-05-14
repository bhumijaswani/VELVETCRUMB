import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const CATEGORIES = ['all', 'cakes', 'pastries', 'cookies', 'brownies', 'breads', 'drinks', 'specials'];

export default function MenuPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [activeCategory, setActiveCategory] = useState(category || 'all');

  useEffect(() => {
    setActiveCategory(category || 'all');
  }, [category]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ sort, limit: 50 });
    if (activeCategory !== 'all') params.set('category', activeCategory);
    if (search) params.set('search', search);
    API.get(`/products?${params}`)
      .then(res => setProducts(res.data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeCategory, sort, search]);

  const handleCategory = (cat) => {
    setActiveCategory(cat);
    navigate(cat === 'all' ? '/menu' : `/menu/${cat}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <p className="font-accent text-xl text-cocoa-500 mb-1">fresh daily</p>
        <h1 className="font-display text-4xl font-bold text-cocoa-800">Our Menu</h1>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-cocoa-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text" placeholder="Search products..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} className="input-field w-full sm:w-48">
          <option value="-createdAt">Newest First</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => handleCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-bold capitalize transition-all ${activeCategory === cat ? 'bg-cocoa-700 text-cream-100 shadow-md' : 'bg-white text-cocoa-600 border border-cocoa-200 hover:border-cocoa-400'}`}>
            {cat === 'all' ? '🌟 All Items' : cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? <LoadingSpinner text="Loading menu..." /> : (
        <>
          <p className="text-sm text-cocoa-400 mb-4">{products.length} item{products.length !== 1 ? 's' : ''} found</p>
          {products.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display text-2xl text-cocoa-700 mb-2">Nothing found</h3>
              <p className="text-cocoa-400">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
