import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
    const token = sessionStorage.getItem('token');
    const role = sessionStorage.getItem('role');

    if (!token) {
        // Not logged in, redirect to login page
        return <Navigate to="/" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        // Logged in but doesn't have required role
        // Redirect to their respective dashboard based on actual role
        if (role === 'Super Admin') return <Navigate to="/admin" replace />;
        if (role === 'Doctor') return <Navigate to="/doctor" replace />;
        if (role === 'Receptionist') return <Navigate to="/receptionist" replace />;

        // Fallback
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
