import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Shield, Lock, Users, ArrowRight, Check, Star } from 'lucide-react';

const features = [
    { icon: Lock, title: 'JWT Authentication', desc: 'Secure stateless auth with signed JSON Web Tokens and auto-refresh.' },
    { icon: Shield, title: 'Role-Based Access', desc: 'Granular user and admin roles with middleware-level route protection.' },
    { icon: Users, title: 'User Management', desc: 'Full admin panel with real-time user CRUD operations.' },
    { icon: Zap, title: 'REST API Ready', desc: 'Clean Express.js API with Mongoose ODM and MongoDB Atlas.' },
];

const plans = [
    { name: 'Starter', price: '$0', desc: 'For individuals & students', features: ['1 Project', 'JWT Auth', '10k API calls/mo', 'Community Support'], cta: 'Get Started', highlight: false },
    { name: 'Pro', price: '$30', desc: 'For growing teams', features: ['Unlimited Projects', 'Role-Based Access', '500k API calls/mo', 'Priority Support', 'Analytics'], cta: 'Start Free Trial', highlight: true },
    { name: 'Enterprise', price: 'Custom', desc: 'For large organizations', features: ['Everything in Pro', 'Custom Roles', 'SLA Guarantee', 'Dedicated Engineer'], cta: 'Contact Sales', highlight: false },
];

const FloatingCard = ({ children, className, delay = 0 }) => (
    <motion.div
        className={`absolute card p-3 text-xs text-white/70 ${className}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { delay } }}
        style={{ animation: `float ${4 + delay}s ease-in-out infinite ${delay}s` }}
    >
        {children}
    </motion.div>
);

export default function Landing() {
    return (
        <div className="min-h-screen bg-dark-800 bg-mesh bg-dots text-white overflow-x-hidden">
            {/* Navbar */}
            <nav className="flex items-center justify-between px-6 md:px-12 h-16 border-b border-dark-300 bg-dark-800/80 backdrop-blur-md sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center shadow-neon">
                        <Zap size={14} className="text-black" />
                    </div>
                    <span className="font-black text-white text-lg">Auth<span className="text-neon">SaaS</span></span>
                </div>
                <div className="flex items-center gap-3">
                    <Link to="/login" className="text-white/70 hover:text-white text-sm font-medium transition-colors">Sign In</Link>
                    <Link to="/register" className="btn-primary-glow text-sm py-2 px-4">
                        Get Started <ArrowRight size={14} />
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative flex flex-col items-center text-center px-6 pt-24 pb-32 overflow-hidden">
                {/* Glow orbs */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] 
                        bg-green-500/5 rounded-full blur-3xl pointer-events-none" />

                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 
                     rounded-full px-4 py-1.5 text-xs text-green-400 font-medium mb-6"
                >
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    Production-ready Auth Starter Kit
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl font-black tracking-tight max-w-4xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                >
                    The Auth Platform
                    <br />
                    <span className="gradient-text">Built for Builders</span>
                </motion.h1>

                <motion.p
                    className="text-white/50 text-lg md:text-xl mt-6 max-w-2xl leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Full-stack authentication with React, Node.js, MongoDB, and JWT.
                    Role-based access control, secure routes, and a stunning dashboard — ready in minutes.
                </motion.p>

                <motion.div
                    className="flex items-center gap-4 mt-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <Link to="/register" className="btn-primary-glow text-base py-3 px-8">
                        Start for free <ArrowRight size={16} />
                    </Link>
                    <Link to="/login" className="btn-ghost text-base py-3 px-8">
                        Sign In
                    </Link>
                </motion.div>

                {/* Stats */}
                <motion.div
                    className="flex items-center gap-8 mt-14 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    {[['10k+', 'Developers'], ['99.9%', 'Uptime'], ['< 10ms', 'Auth Speed']].map(([val, lbl]) => (
                        <div key={lbl}>
                            <p className="text-2xl font-black text-neon">{val}</p>
                            <p className="text-xs text-white/30 mt-0.5">{lbl}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Floating cards */}
                <div className="relative hidden lg:block w-full mt-20 h-64">
                    <FloatingCard className="left-[8%] top-0" delay={0}>
                        <div className="flex items-center gap-2 text-green-400"><Check size={12} /> JWT Token Generated</div>
                        <div className="text-white/30 mt-1">2ms response time</div>
                    </FloatingCard>
                    <FloatingCard className="left-1/2 -translate-x-1/2 top-4" delay={0.3}>
                        <div className="flex items-center gap-2"><Shield size={12} className="text-purple-400" /> Admin Route Protected</div>
                        <div className="text-white/30 mt-1">403 Forbidden → user role</div>
                    </FloatingCard>
                    <FloatingCard className="right-[8%] top-0" delay={0.6}>
                        <div className="flex items-center gap-2 text-blue-400"><Users size={12} /> 3 users registered today</div>
                        <div className="text-white/30 mt-1">Role: user, admin, user</div>
                    </FloatingCard>
                </div>
            </section>

            {/* Features */}
            <section className="px-6 md:px-12 py-24 bg-dark-700">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Everything you need</h2>
                        <p className="text-white/40 text-lg">A complete auth system, not just a boilerplate.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                className="card-hover p-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-xl 
                               flex items-center justify-center mb-4">
                                    <f.icon size={18} className="text-green-400" />
                                </div>
                                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                                <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section className="px-6 md:px-12 py-24">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-black mb-4">Simple Pricing</h2>
                        <p className="text-white/40 text-lg">Start free, scale as you grow.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {plans.map((plan, i) => (
                            <motion.div
                                key={plan.name}
                                className={`card p-8 flex flex-col ${plan.highlight ? 'border-green-500/40 shadow-neon relative' : ''}`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                {plan.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-black 
                                 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                        <Star size={10} fill="currentColor" /> Most Popular
                                    </div>
                                )}
                                <div>
                                    <p className="text-white/40 text-sm font-medium mb-1">{plan.name}</p>
                                    <div className="flex items-end gap-1 mb-2">
                                        <span className="text-4xl font-black text-white">{plan.price}</span>
                                        {plan.price !== 'Custom' && <span className="text-white/30 mb-1">/mo per user</span>}
                                    </div>
                                    <p className="text-white/40 text-sm mb-6">{plan.desc}</p>
                                </div>
                                <ul className="space-y-3 flex-1 mb-8">
                                    {plan.features.map(f => (
                                        <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                                            <Check size={14} className="text-green-500 flex-shrink-0" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    to="/register"
                                    className={plan.highlight ? 'btn-primary-glow justify-center' : 'btn-ghost justify-center border-dark-300'}
                                >
                                    {plan.cta}
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 md:px-12 py-24 bg-dark-700">
                <motion.div
                    className="max-w-3xl mx-auto text-center card border-green-500/20 p-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                >
                    <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-2xl 
                         flex items-center justify-center mx-auto mb-6">
                        <Zap size={28} className="text-green-400" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black mb-4">Ready to build?</h2>
                    <p className="text-white/40 mb-8 text-lg">Create your account and explore the dashboard in under 30 seconds.</p>
                    <Link to="/register" className="btn-primary-glow text-base py-3 px-10 inline-flex">
                        Create free account <ArrowRight size={16} />
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="border-t border-dark-300 px-6 md:px-12 py-8 flex items-center justify-between text-white/30 text-sm">
                <div className="flex items-center gap-2">
                    <Zap size={14} className="text-green-500" />
                    <span>AuthSaaS © 2024</span>
                </div>
                <div className="flex items-center gap-6">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Docs</a>
                </div>
            </footer>
        </div>
    );
}
