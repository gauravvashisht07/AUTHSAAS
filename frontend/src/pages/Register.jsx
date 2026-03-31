import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Lock, User, Zap, ArrowRight, Shield } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
    const { register: registerUser } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedRole, setSelectedRole] = useState('user');

    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const password = watch('password');

    const onSubmit = async (data) => {
        setError('');
        setLoading(true);
        try {
            await registerUser(data.name, data.email, data.password, selectedRole);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-800 bg-mesh flex items-center justify-center p-6">
            {/* Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] 
                      bg-green-500/4 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                className="w-full max-w-md relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Card */}
                <div className="card p-8 shadow-glass">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-neon flex-shrink-0">
                            <Zap size={18} className="text-black" />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-white">Create account</h1>
                            <p className="text-white/40 text-sm">Join AuthSaaS for free today</p>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <motion.div
                            className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl mb-5"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            {error}
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Name */}
                        <div>
                            <label className="text-sm font-medium text-white/60 mb-1.5 block">Full name</label>
                            <div className="relative">
                                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                <input
                                    id="reg-name"
                                    className="input-field pl-11"
                                    placeholder="John Doe"
                                    type="text"
                                    {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })}
                                />
                            </div>
                            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="text-sm font-medium text-white/60 mb-1.5 block">Email address</label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                <input
                                    id="reg-email"
                                    className="input-field pl-11"
                                    placeholder="you@example.com"
                                    type="email"
                                    {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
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
                                    id="reg-password"
                                    className="input-field pl-11 pr-11"
                                    placeholder="Min 6 characters"
                                    type={showPassword ? 'text' : 'password'}
                                    {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })}
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70">
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
                        </div>

                        {/* Confirm password */}
                        <div>
                            <label className="text-sm font-medium text-white/60 mb-1.5 block">Confirm password</label>
                            <div className="relative">
                                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                                <input
                                    id="reg-confirm"
                                    className="input-field pl-11"
                                    placeholder="Repeat password"
                                    type="password"
                                    {...register('confirm', { required: 'Please confirm password', validate: val => val === password || 'Passwords do not match' })}
                                />
                            </div>
                            {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm.message}</p>}
                        </div>

                        {/* Role selector */}
                        <div>
                            <label className="text-sm font-medium text-white/60 mb-2 block">Account type <span className="text-white/30">(demo)</span></label>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { val: 'user', icon: User, label: 'User', desc: 'Standard access' },
                                    { val: 'admin', icon: Shield, label: 'Admin', desc: 'Full access' },
                                ].map(({ val, icon: Icon, label, desc }) => (
                                    <button
                                        key={val}
                                        type="button"
                                        id={`role-${val}`}
                                        onClick={() => setSelectedRole(val)}
                                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all duration-200
                      ${selectedRole === val
                                                ? 'border-green-500/60 bg-green-500/10 text-white'
                                                : 'border-dark-300 text-white/50 hover:border-dark-200 hover:text-white/70'}`}
                                    >
                                        <Icon size={16} className={selectedRole === val ? 'text-green-400' : ''} />
                                        <div>
                                            <p className="text-xs font-semibold">{label}</p>
                                            <p className="text-[10px] opacity-60">{desc}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            id="reg-submit"
                            type="submit"
                            disabled={loading}
                            className="btn-primary-glow w-full justify-center py-3.5 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                    Creating account...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    Create account <ArrowRight size={16} />
                                </span>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-white/40 text-sm mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="text-green-400 hover:text-green-300 font-medium transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>

                {/* Back to home */}
                <div className="text-center mt-4">
                    <Link to="/" className="text-white/30 hover:text-white/60 text-sm transition-colors">
                        ← Back to home
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
