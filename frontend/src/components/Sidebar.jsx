import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard, Shield, Settings, LogOut, ChevronLeft,
    ChevronRight, Zap, Users
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin', icon: Shield, label: 'Admin Panel', adminOnly: true },
];

export default function Sidebar({ collapsed, setCollapsed }) {
    const { user, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

    return (
        <motion.aside
            className="flex flex-col h-full bg-dark-700 border-r border-dark-300 relative"
            animate={{ width: collapsed ? 72 : 240 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
            {/* Toggle button */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute -right-3 top-8 z-10 w-6 h-6 bg-dark-400 border border-dark-300 
                   rounded-full flex items-center justify-center text-white/60 hover:text-green-500 
                   hover:border-green-500/50 transition-all duration-200"
            >
                {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
            </button>

            {/* Logo */}
            <div className="flex items-center gap-3 px-4 h-16 border-b border-dark-300 flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-neon">
                    <Zap size={16} className="text-black" />
                </div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            transition={{ duration: 0.2 }}
                            className="font-black text-white text-lg tracking-tight"
                        >
                            Auth<span className="text-neon">SaaS</span>
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                <AnimatePresence>
                    {!collapsed && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="px-4 pb-2 text-xs font-semibold text-white/30 uppercase tracking-widest"
                        >
                            Dashboards
                        </motion.p>
                    )}
                </AnimatePresence>

                {navItems.map(({ to, icon: Icon, label, adminOnly }) => {
                    if (adminOnly && !isAdmin) return null;
                    return (
                        <NavLink key={to} to={to}>
                            {({ isActive }) => (
                                <div
                                    title={collapsed ? label : ''}
                                    className={isActive ? 'nav-item-active' : 'nav-item'}
                                    style={collapsed ? { justifyContent: 'center' } : {}}
                                >
                                    <Icon size={18} className="flex-shrink-0" />
                                    <AnimatePresence>
                                        {!collapsed && (
                                            <motion.span
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.15 }}
                                            >
                                                {label}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </div>
                            )}
                        </NavLink>
                    );
                })}

                {/* Separator */}
                <div className="border-t border-dark-300 my-3" />

                <AnimatePresence>
                    {!collapsed && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="px-4 pb-2 text-xs font-semibold text-white/30 uppercase tracking-widest"
                        >
                            Settings
                        </motion.p>
                    )}
                </AnimatePresence>

                <button
                    title={collapsed ? 'Logout' : ''}
                    onClick={handleLogout}
                    className="nav-item w-full text-red-400/70 hover:text-red-400 hover:bg-red-500/10"
                    style={collapsed ? { justifyContent: 'center' } : {}}
                >
                    <LogOut size={18} className="flex-shrink-0" />
                    <AnimatePresence>
                        {!collapsed && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.15 }}
                            >
                                Logout
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </nav>

            {/* User info at bottom */}
            <div className="flex items-center gap-3 px-4 py-4 border-t border-dark-300 flex-shrink-0">
                <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center 
                        text-black font-bold text-xs flex-shrink-0">
                    {initials}
                </div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="overflow-hidden"
                        >
                            <p className="text-white text-sm font-semibold truncate">{user?.name || 'User'}</p>
                            <p className="text-white/40 text-xs truncate">{user?.email}</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.aside>
    );
}
