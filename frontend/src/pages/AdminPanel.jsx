import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Trash2, RefreshCw, Users, MoreHorizontal, Search } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { protectedAPI } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';

export default function AdminPanel() {
    const { user: currentUser } = useAuth();
    const [collapsed, setCollapsed] = useState(false);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [actionLoading, setActionLoading] = useState(null);
    const [successMsg, setSuccessMsg] = useState('');

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await protectedAPI.adminUsers();
            setUsers(res.data.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const showSuccess = (msg) => {
        setSuccessMsg(msg);
        setTimeout(() => setSuccessMsg(''), 3000);
    };

    const handleDelete = async (id, name) => {
        if (!confirm(`Delete user "${name}"? This cannot be undone.`)) return;
        setActionLoading(id + '_delete');
        try {
            await protectedAPI.deleteUser(id);
            setUsers(prev => prev.filter(u => u._id !== id));
            showSuccess(`User "${name}" deleted successfully`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete user');
        } finally {
            setActionLoading(null);
        }
    };

    const handleRoleChange = async (id, currentRole, name) => {
        const newRole = currentRole === 'admin' ? 'user' : 'admin';
        setActionLoading(id + '_role');
        try {
            const res = await protectedAPI.changeRole(id, newRole);
            setUsers(prev => prev.map(u => u._id === id ? { ...u, role: res.data.data.role } : u));
            showSuccess(`"${name}" promoted to ${newRole}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to change role');
        } finally {
            setActionLoading(null);
        }
    };

    const filtered = users.filter(u =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    const adminCount = users.filter(u => u.role === 'admin').length;
    const userCount = users.filter(u => u.role === 'user').length;

    return (
        <div className="flex h-screen bg-dark-800 overflow-hidden">
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

            <div className="flex flex-col flex-1 min-w-0">
                <Navbar title="Admin Panel" />

                <main className="flex-1 overflow-y-auto p-6 bg-dark-800 bg-dots">
                    <div className="max-w-6xl mx-auto space-y-6">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <h1 className="text-2xl font-black text-white">Admin Panel</h1>
                                    <span className="badge-admin">Admin Only</span>
                                </div>
                                <p className="text-white/40 text-sm mt-0.5">Manage all registered users</p>
                            </div>
                            <button
                                onClick={fetchUsers}
                                disabled={loading}
                                className="btn-ghost py-2 px-4 text-sm"
                            >
                                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                                Refresh
                            </button>
                        </div>

                        {/* Success/Error messages */}
                        {successMsg && (
                            <motion.div
                                className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm px-4 py-3 rounded-xl"
                                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                            >
                                ✓ {successMsg}
                            </motion.div>
                        )}
                        {error && (
                            <motion.div
                                className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl"
                                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                            >
                                {error}
                                <button onClick={() => setError('')} className="ml-2 underline">Dismiss</button>
                            </motion.div>
                        )}

                        {/* Stats mini cards */}
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { label: 'Total Users', value: users.length, color: '#00FF88' },
                                { label: 'Regular Users', value: userCount, color: '#3b82f6' },
                                { label: 'Admins', value: adminCount, color: '#a855f7' },
                            ].map(({ label, value, color }, i) => (
                                <motion.div
                                    key={label}
                                    className="card p-4"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-8 rounded-full" style={{ background: color }} />
                                        <div>
                                            <p className="text-white/40 text-xs">{label}</p>
                                            <p className="text-2xl font-black text-white">{value}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Search + table */}
                        <motion.div
                            className="card overflow-hidden"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            {/* Table header with search */}
                            <div className="flex items-center justify-between p-5 border-b border-dark-300 gap-4">
                                <h3 className="text-white font-semibold flex items-center gap-2">
                                    <Users size={16} className="text-green-400" />
                                    All Users
                                    <span className="text-white/30 font-normal text-sm">({filtered.length})</span>
                                </h3>
                                <div className="flex items-center gap-2 bg-dark-600 border border-dark-300 rounded-xl px-3 py-2 w-56">
                                    <Search size={13} className="text-white/30" />
                                    <input
                                        type="text"
                                        placeholder="Search users..."
                                        value={search}
                                        onChange={e => setSearch(e.target.value)}
                                        className="bg-transparent text-sm text-white placeholder-white/30 outline-none w-full"
                                    />
                                </div>
                            </div>

                            {loading ? (
                                <div className="flex items-center justify-center p-16">
                                    <div className="w-8 h-8 border-2 border-dark-300 border-t-green-500 rounded-full animate-spin" />
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="border-b border-dark-300 bg-dark-600/30">
                                            <tr>
                                                <th className="table-header">#</th>
                                                <th className="table-header">User</th>
                                                <th className="table-header">Role</th>
                                                <th className="table-header">Joined</th>
                                                <th className="table-header">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filtered.length > 0 ? filtered.map((user, idx) => (
                                                <tr key={user._id} className="table-row">
                                                    <td className="table-cell text-white/30 w-12">{idx + 1}</td>
                                                    <td className="table-cell">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-9 h-9 rounded-xl bg-green-500 flex items-center justify-center 
                                             text-black font-bold text-xs flex-shrink-0">
                                                                {user.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                                                            </div>
                                                            <div>
                                                                <p className="text-white font-semibold text-sm flex items-center gap-1.5">
                                                                    {user.name}
                                                                    {currentUser?.id === user._id && (
                                                                        <span className="text-[10px] text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded">(you)</span>
                                                                    )}
                                                                </p>
                                                                <p className="text-white/40 text-xs">{user.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="table-cell">
                                                        <button
                                                            onClick={() => handleRoleChange(user._id, user.role, user.name)}
                                                            disabled={!!actionLoading || currentUser?.id === user._id}
                                                            className={`${user.role === 'admin' ? 'badge-admin' : 'badge-user'} 
                                         cursor-pointer hover:opacity-80 transition-opacity
                                         disabled:cursor-not-allowed disabled:opacity-50`}
                                                            title="Click to toggle role"
                                                        >
                                                            {actionLoading === user._id + '_role' ? '...' : user.role}
                                                        </button>
                                                    </td>
                                                    <td className="table-cell text-white/40 text-xs">
                                                        {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                    </td>
                                                    <td className="table-cell">
                                                        {currentUser?.id !== user._id && (
                                                            <button
                                                                id={`delete-${user._id}`}
                                                                onClick={() => handleDelete(user._id, user.name)}
                                                                disabled={!!actionLoading}
                                                                className="w-8 h-8 flex items-center justify-center text-red-400/50 hover:text-red-400 
                                           hover:bg-red-500/10 rounded-lg transition-all duration-200 disabled:opacity-30"
                                                                title="Delete user"
                                                            >
                                                                {actionLoading === user._id + '_delete'
                                                                    ? <RefreshCw size={13} className="animate-spin" />
                                                                    : <Trash2 size={14} />}
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan={5} className="text-center py-16 text-white/30">
                                                        {search ? 'No users match your search' : 'No users found'}
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </main>
            </div>
        </div>
    );
}
