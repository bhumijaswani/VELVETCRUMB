import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setUserOpen(false); };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/menu/cakes', label: 'Cakes' },
    { to: '/menu/pastries', label: 'Pastries' },
  ];

  return (
    <nav className="bg-cocoa-700 text-cream-100 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🎂</span>
            <div>
              <span className="font-display text-xl font-bold text-gold-300">VelvetCrumb</span>
              <p className="text-xs text-cream-300 -mt-1 font-accent">artisan bakery</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to}
                className={`text-sm font-body font-bold tracking-wide transition-colors ${location.pathname === l.to ? 'text-gold-300' : 'text-cream-200 hover:text-gold-300'}`}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link to="/cart" className="relative p-2 hover:text-gold-300 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-400 text-cocoa-800 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative">
                <button onClick={() => setUserOpen(!userOpen)} className="flex items-center gap-2 bg-cocoa-600 hover:bg-cocoa-500 px-3 py-2 rounded-full transition-colors">
                  <div className="w-7 h-7 bg-gold-400 rounded-full flex items-center justify-center text-cocoa-800 font-bold text-sm">
                    {user.name[0].toUpperCase()}
                  </div>
                  <span className="text-sm font-body hidden sm:block">{user.name.split(' ')[0]}</span>
                </button>
                {userOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-cream-200 py-1 z-50 animate-fade-in">
                    {isAdmin && <Link to="/admin" onClick={() => setUserOpen(false)} className="block px-4 py-2 text-sm text-cocoa-800 hover:bg-cream-100 font-bold">⚙️ Admin Panel</Link>}
                    <Link to="/profile" onClick={() => setUserOpen(false)} className="block px-4 py-2 text-sm text-cocoa-800 hover:bg-cream-100">My Profile</Link>
                    <Link to="/orders" onClick={() => setUserOpen(false)} className="block px-4 py-2 text-sm text-cocoa-800 hover:bg-cream-100">My Orders</Link>
                    <hr className="my-1 border-cream-200" />
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-rose-500 hover:bg-cream-100">Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-gold text-sm py-2 px-4">Sign In</Link>
            )}

            {/* Mobile Menu Button */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden pb-3 border-t border-cocoa-600 pt-3 animate-fade-in">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm font-bold text-cream-200 hover:text-gold-300">{l.label}</Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
