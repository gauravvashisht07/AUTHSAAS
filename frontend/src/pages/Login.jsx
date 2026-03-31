import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, Zap, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/dashboard';
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        setError('');
        setLoading(true);
        try {
            await login(data.email, data.password);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-800 bg-mesh flex">
            {/* Left panel */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 bg-dark-700 border-r border-dark-300 p-12 relative overflow-hidden">
                {/* Glow */}
                <div className="absolute inset-0 bg-green-500/3 pointer-events-none" />
                <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-500/8 rounded-full blur-3xl" />

                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center shadow-neon">
                        <Zap size={16} className="text-black" />
                    </div>
                    <span className="font-black text-white text-xl">Auth<span className="text-neon">SaaS</span></span>
                </div>

                {/* Quote */}
                <div>
                    <blockquote className="text-2xl font-light text-white/80 leading-relaxed mb-6">
                        "The best auth system is the one you don't have to think about."
                    </blockquote>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-black font-bold text-sm">JD</div>
                        <div>
                            <p className="text-white font-semibold text-sm">Jane Doe</p>
                            <p className="text-white/40 text-xs">Senior Engineer, TechCorp</p>
                        </div>
                    </div>
                </div>

                {/* Stats at bottom */}
                <div className="flex gap-8">
                    {[['10k+', 'Users'], ['99.9%', 'Uptime'], ['2ms', 'Auth Speed']].map(([val, lbl]) => (
                        <div key={lbl}>
                            <p className="text-xl font-black text-neon">{val}</p>
                            <p className="text-xs text-white/30">{lbl}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: form */}
            <div className="flex-1 flex items-center justify-center p-6">
                <motion.div
                    className="w-full max-w-md"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Mobile logo */}
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center shadow-neon">
                            <Zap size={14} className="text-black" />
                        </div>
                        <span className="font-black text-white text-lg">Auth<span className="text-neon">SaaS</span></span>
                    </div>

                    <h1 className="text-3xl font-black text-white mb-2">Welcome back</h1>
                    <p className="text-white/40 mb-8">Sign in to your account to continue</p>

                    {/* Error */}
                    {error && (
                        <motion.div
                            className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl mb-6"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label className="text-sm font-medium text-white/60 mb-1.5 block">Email address</label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                <input
                                    id="login-email"
                                    className="input-field pl-11"
                                    placeholder="you@example.com"
                                    type="email"
                                    {...register('email', { required: 'Email is required' })}
                                />
                            </div>
                            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="text-sm font-medium text-white/60 mb-1.5 block">Password</label>
                            <div className="relative">
                                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                <input
                                    id="login-password"
                                    className="input-field pl-11 pr-11"
                                    placeholder="••••••••"
                                    type={showPassword ? 'text' : 'password'}
                                    {...register('password', { required: 'Password is required' })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70"
                                >
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
                        </div>

                        {/* Submit */}
                        <button
                            id="login-submit"
                            type="submit"
                            disabled={loading}
                            className="btn-primary-glow w-full justify-center py-3.5 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                    Signing in...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    Sign In <ArrowRight size={16} />
                                </span>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-white/40 text-sm mt-6">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-green-400 hover:text-green-300 font-medium transition-colors">
                            Create one for free
                        </Link>
                    </p>

                    {/* Demo credentials */}
                    <div className="mt-8 p-4 bg-dark-600 border border-dark-300 rounded-xl">
                        <p className="text-xs text-white/30 font-medium uppercase tracking-wider mb-2">Demo Credentials</p>
                        <div className="space-y-1 text-xs text-white/50">
                            <p>Admin: <span className="text-white/70">admin@authsaas.com / admin123</span></p>
                            <p>User: <span className="text-white/70">user@authsaas.com / user1234</span></p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
