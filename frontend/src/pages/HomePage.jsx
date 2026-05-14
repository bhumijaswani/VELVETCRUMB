import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import ProductCard from '../components/common/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const categories = [
  { key: 'cakes', label: 'Cakes', emoji: '🎂', desc: 'Celebration & custom cakes' },
  { key: 'pastries', label: 'Pastries', emoji: '🥐', desc: 'Flaky, buttery perfection' },
  { key: 'cookies', label: 'Cookies', emoji: '🍪', desc: 'Crisp & chewy delights' },
  { key: 'brownies', label: 'Brownies', emoji: '🍫', desc: 'Fudgy chocolate goodness' },
  { key: 'breads', label: 'Breads', emoji: '🍞', desc: 'Artisan sourdough & more' },
  { key: 'drinks', label: 'Drinks', emoji: '☕', desc: 'Coffee & beverages' },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/products?featured=true&limit=6')
      .then(res => setFeatured(res.data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-cocoa-800 text-cream-100 overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1587314168485-3236d6710814?w=1400)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-2xl">
            <p className="font-accent text-2xl text-gold-300 mb-2">artisan bakery since 2020</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              Baked with <span className="text-gold-300 italic">Love</span> & Craft
            </h1>
            <p className="text-cream-300 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Every cake tells a story. Every pastry carries a memory. Handcrafted daily from the finest ingredients, delivered fresh to your door.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/menu" className="btn-gold text-base">Explore Menu</Link>
              <Link to="/menu/cakes" className="btn-secondary border-cream-300 text-cream-100 hover:bg-cream-100 hover:text-cocoa-800 text-base">Order a Cake</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-cream-50 to-transparent" />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <p className="font-accent text-xl text-cocoa-500 mb-1">what we bake</p>
          <h2 className="font-display text-4xl font-bold text-cocoa-800">Our Categories</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(cat => (
            <Link key={cat.key} to={`/menu/${cat.key}`}
              className="card p-4 text-center hover:bg-cocoa-700 hover:text-cream-100 group transition-all duration-200 cursor-pointer">
              <div className="text-4xl mb-2">{cat.emoji}</div>
              <h3 className="font-display font-bold text-cocoa-700 group-hover:text-gold-300 text-sm">{cat.label}</h3>
              <p className="text-xs text-cocoa-400 group-hover:text-cream-300 mt-1 hidden sm:block">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-cream-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="font-accent text-xl text-cocoa-500 mb-1">crowd favourites</p>
            <h2 className="font-display text-4xl font-bold text-cocoa-800">Featured Delights</h2>
          </div>
          {loading ? <LoadingSpinner text="Loading..." /> : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map(p => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
          <div className="text-center mt-10">
            <Link to="/menu" className="btn-primary">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: '🧑‍🍳', title: 'Made Fresh Daily', desc: 'Every item is baked fresh each morning using artisan techniques passed down through generations.' },
            { icon: '🌿', title: 'Natural Ingredients', desc: 'We source the finest natural ingredients — no preservatives, no artificial colours, ever.' },
            { icon: '🚚', title: 'Fast Delivery', desc: 'Your order arrives within 2 hours. Free delivery on orders above ₹500.' },
          ].map(item => (
            <div key={item.title} className="card p-8">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="font-display font-bold text-cocoa-800 text-xl mb-2">{item.title}</h3>
              <p className="text-cocoa-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
