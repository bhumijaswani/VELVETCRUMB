import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: '📊', exact: true },
  { to: '/admin/products', label: 'Products', icon: '🎂' },
  { to: '/admin/orders', label: 'Orders', icon: '📦' },
  { to: '/admin/users', label: 'Users', icon: '👥' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  const isActive = (item) => item.exact ? location.pathname === item.to : location.pathname.startsWith(item.to);

  return (
    <div className="min-h-screen flex bg-cream-50">
      {/* Sidebar */}
      <aside className="w-64 bg-cocoa-800 text-cream-100 flex flex-col fixed inset-y-0 left-0 z-40">
        <div className="p-5 border-b border-cocoa-600">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🎂</span>
            <div>
              <p className="font-display font-bold text-gold-300">VelvetCrumb</p>
              <p className="text-xs text-cream-400">Admin Panel</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(item => (
            <Link key={item.to} to={item.to}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${isActive(item) ? 'bg-gold-500 text-cocoa-800' : 'text-cream-300 hover:bg-cocoa-700'}`}>
              <span>{item.icon}</span>{item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-cocoa-600">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-gold-400 rounded-full flex items-center justify-center text-cocoa-800 font-bold text-sm">
              {user?.name[0].toUpperCase()}
            </div>
            <div className="text-xs">
              <p className="font-bold text-cream-200">{user?.name}</p>
              <p className="text-cream-400">Administrator</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full text-left text-xs text-rose-400 hover:text-rose-300 font-bold px-2 py-1">🚪 Sign Out</button>
        </div>
      </aside>

      {/* Main */}
      <main className="ml-64 flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
