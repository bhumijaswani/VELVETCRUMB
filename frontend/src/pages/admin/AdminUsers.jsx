import { useState, useEffect } from 'react';
import API from '../../utils/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchUsers = () => {
    setLoading(true);
    API.get(`/admin/users?page=${page}&limit=15`)
      .then(res => { setUsers(res.data.users); setTotal(res.data.total); setPages(res.data.pages); })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, [page]);

  const handleToggle = async (user) => {
    try {
      await API.put(`/admin/users/${user._id}/toggle`);
      toast.success(`${user.name} ${user.isActive ? 'deactivated' : 'activated'}`);
      fetchUsers();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <p className="font-accent text-xl text-cocoa-400">manage</p>
        <h1 className="font-display text-4xl font-bold text-cocoa-800">Users</h1>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        <div className="card p-4 text-center">
          <p className="font-display font-bold text-cocoa-800 text-2xl">{total}</p>
          <p className="text-sm text-cocoa-400">Total Users</p>
        </div>
        <div className="card p-4 text-center">
          <p className="font-display font-bold text-green-600 text-2xl">{users.filter(u => u.isActive).length}</p>
          <p className="text-sm text-cocoa-400">Active (this page)</p>
        </div>
        <div className="card p-4 text-center col-span-2 sm:col-span-1">
          <p className="font-display font-bold text-cocoa-800 text-2xl">{users.filter(u => u.role === 'admin').length}</p>
          <p className="text-sm text-cocoa-400">Admins (this page)</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-cream-200">
          <p className="text-sm text-cocoa-500 font-bold">{total} registered user{total !== 1 ? 's' : ''}</p>
        </div>

        {loading ? <LoadingSpinner /> : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-cream-100">
                  <tr>
                    {['User', 'Email', 'Phone', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                      <th key={h} className="text-left px-4 py-3 font-bold text-cocoa-600 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {users.map(user => (
                    <tr key={user._id} className="hover:bg-cream-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-gold-300 rounded-full flex items-center justify-center text-cocoa-800 font-bold text-sm flex-shrink-0">
                            {user.name[0].toUpperCase()}
                          </div>
                          <p className="font-bold text-cocoa-800">{user.name}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-cocoa-500">{user.email}</td>
                      <td className="px-4 py-3 text-cocoa-500">{user.phone || '—'}</td>
                      <td className="px-4 py-3">
                        <span className={`badge capitalize ${user.role === 'admin' ? 'bg-gold-100 text-gold-600' : 'bg-cream-200 text-cocoa-600'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`badge ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-500'}`}>
                          {user.isActive ? '✓ Active' : '✗ Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-cocoa-400 whitespace-nowrap">
                        {new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}
                      </td>
                      <td className="px-4 py-3">
                        {user.role !== 'admin' && (
                          <button onClick={() => handleToggle(user)}
                            className={`text-xs font-bold px-3 py-1 border rounded-full transition-colors ${user.isActive
                              ? 'text-rose-400 border-rose-200 hover:bg-rose-50'
                              : 'text-green-600 border-green-200 hover:bg-green-50'}`}>
                            {user.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && <p className="text-center py-10 text-cocoa-400">No users found</p>}
            </div>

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
    </div>
  );
}
