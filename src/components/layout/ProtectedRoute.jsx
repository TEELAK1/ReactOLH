import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * ProtectedRoute Wrapper
 * 
 * Guards routes based on authentication status and user roles.
 * 
 * @param {children} - The component to render if access is granted.
 * @param {allowedRoles} - Array of roles allowed to access this route (optional).
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();

    // 1. If we are still checking local storage, show a spinner
    if (loading) {
        return <div style={{ textAlign: 'center', marginTop: '5rem' }}>Loading...</div>;
    }

    // 2. Not logged in? Go to Login.
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 3. Logged in, but wrong role? Go Home.
    // If allowedRoles is passed (e.g. ['admin']), check if user.role is in it.
    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    // 4. Access Granted
    return children;
};

export default ProtectedRoute;
