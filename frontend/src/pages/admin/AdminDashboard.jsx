import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  preparing: 'bg-orange-100 text-orange-700',
  out_for_delivery: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-500',
};

function StatCard({ icon, label, value, sub, color = 'cocoa' }) {
  return (
    <div className="card p-6 flex items-center gap-4">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-${color}-100`}>{icon}</div>
      <div>
        <p className="text-sm text-cocoa-400 font-body">{label}</p>
        <p className="font-display font-bold text-cocoa-800 text-2xl">{value}</p>
        {sub && <p className="text-xs text-cocoa-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

function MiniBarChart({ data, label }) {
  if (!data?.length) return null;
  const max = Math.max(...data.map(d => d.revenue || d.count || 0), 1);
  return (
    <div>
      <div className="flex items-end gap-1 h-24">
        {data.slice(-20).map((d, i) => {
          const val = d.revenue || d.count || 0;
          const height = Math.max(4, (val / max) * 96);
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-cocoa-800 text-cream-100 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                Day {d._id}: {label === 'revenue' ? `₹${val}` : val}
              </div>
              <div
                className="w-full bg-cocoa-400 hover:bg-gold-500 rounded-t transition-colors cursor-pointer"
                style={{ height: `${height}px` }}
              />
            </div>
          );
        })}
      </div>
      <p className="text-xs text-cocoa-400 mt-2 text-center">Last 20 days</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/admin/dashboard')
      .then(res => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  const { stats, recentOrders, ordersByStatus, monthlySales } = data;

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <p className="font-accent text-xl text-cocoa-400">overview</p>
        <h1 className="font-display text-4xl font-bold text-cocoa-800">Dashboard</h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard icon="📦" label="Total Orders" value={stats.totalOrders.toLocaleString()} sub="All time" />
        <StatCard icon="💰" label="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} sub="Excl. cancelled" />
        <StatCard icon="👥" label="Customers" value={stats.totalUsers.toLocaleString()} sub="Registered accounts" />
        <StatCard icon="🎂" label="Products" value={stats.totalProducts.toLocaleString()} sub="In catalog" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Sales Chart */}
        <div className="card p-6 lg:col-span-2">
          <h2 className="font-display font-bold text-cocoa-800 text-lg mb-4">Daily Revenue (Last 20 Days)</h2>
          {monthlySales?.length > 0
            ? <MiniBarChart data={monthlySales} label="revenue" />
            : <p className="text-cocoa-400 text-sm py-8 text-center">No sales data yet</p>
          }
        </div>

        {/* Orders by Status */}
        <div className="card p-6">
          <h2 className="font-display font-bold text-cocoa-800 text-lg mb-4">Orders by Status</h2>
          <div className="space-y-2">
            {ordersByStatus.map(s => (
              <div key={s._id} className="flex items-center justify-between">
                <span className={`badge capitalize ${STATUS_COLORS[s._id] || 'bg-gray-100 text-gray-600'}`}>
                  {s._id?.replace('_', ' ')}
                </span>
                <span className="font-bold text-cocoa-700">{s.count}</span>
              </div>
            ))}
            {ordersByStatus.length === 0 && <p className="text-cocoa-400 text-sm">No orders yet</p>}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-cocoa-800 text-lg">Recent Orders</h2>
          <Link to="/admin/orders" className="text-sm text-cocoa-500 hover:text-cocoa-700 font-bold">View all →</Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="text-cocoa-400 text-sm py-4 text-center">No orders yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-cream-200">
                  <th className="text-left py-2 pr-4 font-bold text-cocoa-600">Order #</th>
                  <th className="text-left py-2 pr-4 font-bold text-cocoa-600">Customer</th>
                  <th className="text-left py-2 pr-4 font-bold text-cocoa-600">Amount</th>
                  <th className="text-left py-2 pr-4 font-bold text-cocoa-600">Status</th>
                  <th className="text-left py-2 font-bold text-cocoa-600">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order._id} className="border-b border-cream-100 hover:bg-cream-50">
                    <td className="py-3 pr-4 font-bold text-cocoa-800">{order.orderNumber}</td>
                    <td className="py-3 pr-4 text-cocoa-600">{order.user?.name || 'N/A'}</td>
                    <td className="py-3 pr-4 font-bold text-cocoa-700">₹{order.total.toLocaleString()}</td>
                    <td className="py-3 pr-4">
                      <span className={`badge capitalize ${STATUS_COLORS[order.status]}`}>{order.status.replace('_', ' ')}</span>
                    </td>
                    <td className="py-3 text-cocoa-400">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
