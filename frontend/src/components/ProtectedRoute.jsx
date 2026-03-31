import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Loading spinner
const Spinner = () => (
    <div className="min-h-screen bg-dark-800 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-2 border-dark-300 border-t-green-500 rounded-full animate-spin" />
            <p className="text-white/40 text-sm">Loading...</p>
        </div>
    </div>
);

// Require authentication
export const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();
    if (loading) return <Spinner />;
    if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
    return children;
};

// Require admin role
export const AdminRoute = ({ children }) => {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    const location = useLocation();
    if (loading) return <Spinner />;
    if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
    if (!isAdmin) return <Navigate to="/dashboard" replace />;
    return children;
};

// Redirect logged-in users away from auth pages
export const GuestRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    if (loading) return <Spinner />;
    if (isAuthenticated) return <Navigate to="/dashboard" replace />;
    return children;
};
