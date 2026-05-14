import { useState, useEffect } from 'react';
import API from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

const CATEGORIES = ['cakes', 'pastries', 'cookies', 'brownies', 'drinks', 'breads', 'specials'];

const EMPTY_FORM = {
  name: '', description: '', price: '', category: 'cakes',
  image: '', weight: '', servings: 1, stock: 100,
  isAvailable: true, isFeatured: false,
  ingredients: '', tags: '',
};

function ProductModal({ product, onClose, onSaved }) {
  const [form, setForm] = useState(product ? {
    ...product,
    ingredients: product.ingredients?.join(', ') || '',
    tags: product.tags?.join(', ') || '',
  } : EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        servings: parseInt(form.servings),
        stock: parseInt(form.stock),
        ingredients: form.ingredients ? form.ingredients.split(',').map(s => s.trim()).filter(Boolean) : [],
        tags: form.tags ? form.tags.split(',').map(s => s.trim()).filter(Boolean) : [],
      };
      if (product) {
        await API.put(`/admin/products/${product._id}`, payload);
        toast.success('Product updated!');
      } else {
        await API.post('/admin/products', payload);
        toast.success('Product created!');
      }
      onSaved();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  return (
    <div className="fixed inset-0 bg-cocoa-900/60 flex items-center justify-center z-50 px-4 py-8 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl animate-fade-up">
        <div className="flex items-center justify-between p-6 border-b border-cream-200">
          <h2 className="font-display font-bold text-cocoa-800 text-xl">{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onClose} className="text-cocoa-400 hover:text-cocoa-700 text-xl font-bold">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Product Name *</label>
              <input name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="e.g. Dark Chocolate Truffle Cake" required />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="input-field resize-none" placeholder="Describe the product..." required />
            </div>
            <div>
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Price (₹) *</label>
              <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} className="input-field" placeholder="0.00" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
                {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Image URL</label>
              <input name="image" value={form.image} onChange={handleChange} className="input-field" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Weight / Size</label>
              <input name="weight" value={form.weight} onChange={handleChange} className="input-field" placeholder="e.g. 500g" />
            </div>
            <div>
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Servings</label>
              <input name="servings" type="number" min="1" value={form.servings} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Stock</label>
              <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} className="input-field" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Ingredients (comma-separated)</label>
              <input name="ingredients" value={form.ingredients} onChange={handleChange} className="input-field" placeholder="flour, butter, eggs, dark chocolate" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-bold text-cocoa-700 mb-1">Tags (comma-separated)</label>
              <input name="tags" value={form.tags} onChange={handleChange} className="input-field" placeholder="bestseller, chocolate, gift" />
            </div>
            <div className="sm:col-span-2 flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} className="accent-cocoa-600 w-4 h-4" />
                <span className="text-sm font-bold text-cocoa-700">Available for Sale</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} className="accent-gold-500 w-4 h-4" />
                <span className="text-sm font-bold text-cocoa-700">⭐ Featured</span>
              </label>
            </div>
          </div>
        </form>
        <div className="p-6 border-t border-cream-200 flex justify-end gap-3">
          <button onClick={onClose} className="btn-secondary">Cancel</button>
          <button onClick={handleSubmit} disabled={saving} className="btn-primary disabled:opacity-50 flex items-center gap-2">
            {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
            {saving ? 'Saving...' : product ? 'Save Changes' : 'Add Product'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [modalProduct, setModalProduct] = useState(undefined); // undefined=closed, null=new, obj=edit

  const fetchProducts = () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit: 15 });
    if (search) params.set('search', search);
    if (category !== 'all') params.set('category', category);
    API.get(`/admin/products?${params}`)
      .then(res => { setProducts(res.data.products); setTotal(res.data.total); setPages(res.data.pages); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, [page, search, category]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await API.delete(`/admin/products/${id}`);
      toast.success(`${name} deleted`);
      fetchProducts();
    } catch { toast.error('Delete failed'); }
  };

  const handleToggleAvail = async (product) => {
    try {
      await API.put(`/admin/products/${product._id}`, { isAvailable: !product.isAvailable });
      toast.success(`${product.name} ${!product.isAvailable ? 'enabled' : 'disabled'}`);
      fetchProducts();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-accent text-xl text-cocoa-400">manage</p>
          <h1 className="font-display text-4xl font-bold text-cocoa-800">Products</h1>
        </div>
        <button onClick={() => setModalProduct(null)} className="btn-primary flex items-center gap-2">
          <span className="text-lg">+</span> Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <input type="text" placeholder="Search products..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
          className="input-field flex-1" />
        <select value={category} onChange={e => { setCategory(e.target.value); setPage(1); }} className="input-field w-full sm:w-44">
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-cream-200 flex items-center justify-between">
          <p className="text-sm text-cocoa-500 font-bold">{total} product{total !== 1 ? 's' : ''}</p>
        </div>

        {loading ? <LoadingSpinner /> : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-cream-100">
                  <tr>
                    {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-bold text-cocoa-600 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {products.map(p => (
                    <tr key={p._id} className="hover:bg-cream-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image || 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=80'}
                            alt={p.name} className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
                          <div>
                            <p className="font-bold text-cocoa-800 leading-tight">{p.name}</p>
                            {p.isFeatured && <span className="text-xs text-gold-500 font-bold">⭐ Featured</span>}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 capitalize text-cocoa-600">{p.category}</td>
                      <td className="px-4 py-3 font-bold text-cocoa-700">₹{p.price.toLocaleString()}</td>
                      <td className="px-4 py-3 text-cocoa-600">{p.stock}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => handleToggleAvail(p)}
                          className={`badge cursor-pointer transition-colors ${p.isAvailable ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-500 hover:bg-red-200'}`}>
                          {p.isAvailable ? '✓ Active' : '✗ Hidden'}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button onClick={() => setModalProduct(p)} className="text-xs font-bold text-cocoa-600 hover:text-cocoa-800 px-3 py-1 border border-cocoa-200 rounded-full hover:border-cocoa-400 transition-colors">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(p._id, p.name)} className="text-xs font-bold text-rose-400 hover:text-rose-600 px-3 py-1 border border-rose-200 rounded-full hover:border-rose-400 transition-colors">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {products.length === 0 && <p className="text-center py-10 text-cocoa-400">No products found</p>}
            </div>

            {/* Pagination */}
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

      {modalProduct !== undefined && (
        <ProductModal
          product={modalProduct}
          onClose={() => setModalProduct(undefined)}
          onSaved={() => { setModalProduct(undefined); fetchProducts(); }}
        />
      )}
    </div>
  );
}
