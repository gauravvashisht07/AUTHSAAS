import { useState } from 'react';
import { Bell, Search, Moon, Globe, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const notifications = [
    { id: 1, text: '2 new users registered', time: 'Just now', color: 'bg-green-500' },
    { id: 2, text: 'Admin role assigned', time: '5 min ago', color: 'bg-purple-500' },
    { id: 3, text: 'System health: OK', time: '1 hour ago', color: 'bg-blue-500' },
];

export default function Navbar({ title = 'Dashboard' }) {
    const { user, isAdmin } = useAuth();
    const [showNotifications, setShowNotifications] = useState(false);
    const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U';

    return (
        <header className="flex items-center justify-between px-6 h-16 border-b border-dark-300 bg-dark-700 flex-shrink-0">
            {/* Left: breadcrumb */}
            <div className="flex items-center gap-2">
                <span className="text-white/30 text-sm">Dashboards</span>
                <span className="text-white/20 text-sm">/</span>
                <span className="text-white text-sm font-medium">{title}</span>
            </div>

            {/* Center: search */}
            <div className="hidden md:flex items-center gap-2 bg-dark-600 border border-dark-300 
                      rounded-xl px-3 py-2 w-64 hover:border-green-500/30 transition-colors">
                <Search size={14} className="text-white/30" />
                <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent text-sm text-white placeholder-white/30 outline-none w-full"
                />
                <kbd className="text-white/20 text-xs border border-dark-200 rounded px-1.5 py-0.5"></kbd>
            </div>

            {/* Right: actions */}
            <div className="flex items-center gap-2">
                {/* Icons */}
                <button className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white 
                           hover:bg-dark-400 rounded-xl transition-all duration-200">
                    <Moon size={16} />
                </button>
                <button className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white 
                           hover:bg-dark-400 rounded-xl transition-all duration-200">
                    <Globe size={16} />
                </button>

                {/* Notifications */}
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white 
                       hover:bg-dark-400 rounded-xl transition-all duration-200 relative"
                    >
                        <Bell size={16} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-green-500 rounded-full" />
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 top-12 w-72 card shadow-glass z-50 p-3 space-y-2">
                            <p className="text-xs font-semibold text-white/40 uppercase tracking-wider pb-1">Notifications</p>
                            {notifications.map(n => (
                                <div key={n.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-dark-400 cursor-pointer transition-colors">
                                    <div className={`w-2 h-2 ${n.color} rounded-full mt-1.5 flex-shrink-0`} />
                                    <div>
                                        <p className="text-sm text-white/80">{n.text}</p>
                                        <p className="text-xs text-white/30">{n.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* User badge */}
                <button className="flex items-center gap-2 bg-dark-500 hover:bg-dark-400 border border-dark-300 
                           rounded-xl px-3 py-1.5 transition-all duration-200">
                    <div className="w-6 h-6 rounded-lg bg-green-500 flex items-center justify-center text-black font-bold text-[10px]">
                        {initials}
                    </div>
                    <span className="text-sm text-white/80 font-medium hidden sm:block max-w-[80px] truncate">
                        {user?.name?.split(' ')[0] || 'User'}
                    </span>
                    {isAdmin && (
                        <span className="badge-admin text-[10px] py-0.5 px-1.5 hidden sm:flex">Admin</span>
                    )}
                    <ChevronDown size={12} className="text-white/30" />
                </button>
            </div>
        </header>
    );
}
