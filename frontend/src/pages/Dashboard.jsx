import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Activity, Cpu, MoreHorizontal, Calendar } from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import { protectedAPI } from '../utils/api';

const ROLE_COLORS = ['#00FF88', '#a855f7'];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload?.length) {
        return (
            <div className="card px-3 py-2 text-xs shadow-glass">
                <p className="text-white/40 mb-1">{label}</p>
                <p className="text-green-400 font-semibold">${payload[0]?.value?.toLocaleString()}</p>
            </div>
        );
    }
    return null;
};

export default function Dashboard() {
    const [collapsed, setCollapsed] = useState(false);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await protectedAPI.dashboard();
                setData(res.data.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load dashboard data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const stats = data?.stats || {};
    const recentUsers = data?.recentUsers || [];

    const statCards = [
        { icon: Users, label: 'Total Users', value: stats.totalUsers ?? 0, trend: stats.weeklyGrowth || '+0%', trendUp: true, accent: '#00FF88' },
        { icon: TrendingUp, label: 'Total Revenue', value: stats.totalRevenue || '$0', trend: '+4.2%', trendUp: true, accent: '#a855f7' },
        { icon: Activity, label: 'Active Sessions', value: stats.activeSessions ?? 0, trend: '+11%', trendUp: true, accent: '#3b82f6' },
        { icon: Cpu, label: 'API Calls', value: stats.apiCalls ?? 0, trend: '-2.1%', trendUp: false, accent: '#f59e0b' },
    ];

    return (
        <div className="flex h-screen bg-dark-800 overflow-hidden">
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

            <div className="flex flex-col flex-1 min-w-0">
                <Navbar title="Overview" />

                <main className="flex-1 overflow-y-auto p-6 bg-dark-800 bg-dots">
                    {loading ? (
                        <div className="flex items-center justify-center h-full">
                            <div className="w-10 h-10 border-2 border-dark-300 border-t-green-500 rounded-full animate-spin" />
                        </div>
                    ) : error ? (
                        <div className="flex items-center justify-center h-full">
                            <div className="card p-8 text-center max-w-md">
                                <p className="text-red-400 font-semibold mb-2">Error loading dashboard</p>
                                <p className="text-white/40 text-sm">{error}</p>
                                <p className="text-white/30 text-xs mt-3">
                                    Make sure your backend is running at <code className="text-green-400">http://localhost:5000</code>
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="max-w-[1400px] mx-auto space-y-6">
                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="text-2xl font-black text-white">Overview</h1>
                                    <p className="text-white/40 text-sm mt-0.5">Welcome back! Here's what's happening.</p>
                                </div>
                                <button className="flex items-center gap-2 bg-dark-500 border border-dark-300 text-white/60 
                                   hover:text-white px-3 py-2 rounded-xl text-sm transition-all">
                                    <Calendar size={14} />
                                    Today
                                </button>
                            </div>

                            {/* Stat Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                                {statCards.map((card, i) => (
                                    <StatCard key={card.label} {...card} delay={i * 0.1} />
                                ))}
                            </div>

                            {/* Charts Row */}
                            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                                {/* Area chart */}
                                <motion.div
                                    className="card p-6 xl:col-span-2"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.4 }}
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <div>
                                            <h3 className="text-white font-semibold">Revenue Overview</h3>
                                            <p className="text-white/40 text-xs mt-0.5">Monthly revenue trend</p>
                                        </div>
                                        <button className="text-white/30 hover:text-white transition-colors">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </div>
                                    <ResponsiveContainer width="100%" height={220}>
                                        <AreaChart data={stats.monthlyRevenue || []} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#00FF88" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#00FF88" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                                            <XAxis dataKey="month" tick={{ fill: '#555', fontSize: 11 }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fill: '#555', fontSize: 11 }} axisLine={false} tickLine={false}
                                                tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                                            <Tooltip content={<CustomTooltip />} />
                                            <Area type="monotone" dataKey="revenue" stroke="#00FF88" strokeWidth={2}
                                                fill="url(#revenueGrad)" dot={{ fill: '#00FF88', r: 3 }} activeDot={{ r: 5 }} />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </motion.div>

                                {/* Donut chart */}
                                <motion.div
                                    className="card p-6"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.5 }}
                                >
                                    <div className="flex items-center justify-between mb-6">
                                        <div>
                                            <h3 className="text-white font-semibold">User Roles</h3>
                                            <p className="text-white/40 text-xs mt-0.5">Role distribution</p>
                                        </div>
                                        <button className="text-white/30 hover:text-white transition-colors">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </div>
                                    <ResponsiveContainer width="100%" height={180}>
                                        <PieChart>
                                            <Pie
                                                data={stats.roleDistribution || [{ name: 'Users', value: 1 }]}
                                                cx="50%" cy="50%"
                                                innerRadius={55} outerRadius={80}
                                                paddingAngle={4}
                                                dataKey="value"
                                            >
                                                {(stats.roleDistribution || []).map((_, idx) => (
                                                    <Cell key={idx} fill={ROLE_COLORS[idx % ROLE_COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Legend
                                                formatter={(val) => <span style={{ color: '#888', fontSize: 12 }}>{val}</span>}
                                                iconType="circle" iconSize={8}
                                            />
                                            <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: 8, fontSize: 12 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="mt-2 space-y-2">
                                        {(stats.roleDistribution || []).map((item, idx) => (
                                            <div key={item.name} className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full" style={{ background: ROLE_COLORS[idx] }} />
                                                    <span className="text-white/60">{item.name}</span>
                                                </div>
                                                <span className="text-white font-semibold">{item.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>

                            {/* Recent Users Table */}
                            <motion.div
                                className="card overflow-hidden"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.6 }}
                            >
                                <div className="flex items-center justify-between p-6 border-b border-dark-300">
                                    <div>
                                        <h3 className="text-white font-semibold">Recent Users</h3>
                                        <p className="text-white/40 text-xs mt-0.5">Latest registered accounts</p>
                                    </div>
                                    <button className="text-white/30 hover:text-white transition-colors">
                                        <MoreHorizontal size={18} />
                                    </button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="border-b border-dark-300 bg-dark-600/30">
                                            <tr>
                                                <th className="table-header">Name</th>
                                                <th className="table-header">Email</th>
                                                <th className="table-header">Role</th>
                                                <th className="table-header">Joined</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {recentUsers.length > 0 ? recentUsers.map((user) => (
                                                <tr key={user._id} className="table-row">
                                                    <td className="table-cell">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center 
                                             text-black font-bold text-xs flex-shrink-0">
                                                                {user.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                                                            </div>
                                                            <span className="font-medium text-white">{user.name}</span>
                                                        </div>
                                                    </td>
                                                    <td className="table-cell text-white/50">{user.email}</td>
                                                    <td className="table-cell">
                                                        <span className={user.role === 'admin' ? 'badge-admin' : 'badge-user'}>
                                                            {user.role}
                                                        </span>
                                                    </td>
                                                    <td className="table-cell text-white/40 text-xs">
                                                        {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan={4} className="text-center py-12 text-white/30">
                                                        No users yet. Register your first account!
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
