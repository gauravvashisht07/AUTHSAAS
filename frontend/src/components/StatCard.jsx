import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

// Animated number counter hook
function useCounter(target, duration = 1500) {
    const ref = useRef(null);
    useEffect(() => {
        const isNumber = typeof target === 'number';
        if (!isNumber || !ref.current) return;
        let start = 0;
        const end = target;
        const range = end - start;
        const startTime = performance.now();
        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
            ref.current.textContent = Math.round(start + range * eased).toLocaleString();
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [target, duration]);
    return ref;
}

export default function StatCard({ icon: Icon, label, value, trend, trendUp, accent = '#00FF88', delay = 0 }) {
    const numericValue = typeof value === 'string' ? null : value;
    const counterRef = useCounter(numericValue);

    return (
        <motion.div
            className="card p-5 flex flex-col gap-3 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            whileHover={{ y: -2, boxShadow: `0 8px 32px rgba(0,0,0,0.5)` }}
        >
            {/* Top: icon + trend */}
            <div className="flex items-center justify-between">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${accent}18`, border: `1px solid ${accent}30` }}
                >
                    <Icon size={18} style={{ color: accent }} />
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg
                          ${trendUp ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'}`}>
                        {trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {trend}
                    </div>
                )}
            </div>

            {/* Value */}
            <div>
                <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
                <p className="stat-number" ref={numericValue !== null ? counterRef : undefined}>
                    {value}
                </p>
            </div>

            {/* Bottom accent line */}
            <div
                className="absolute bottom-0 left-0 h-0.5 w-full opacity-30 rounded-b-xl"
                style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
            />
        </motion.div>
    );
}
