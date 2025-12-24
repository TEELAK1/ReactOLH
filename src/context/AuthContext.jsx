import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create the Context
const AuthContext = createContext();

// Provider Component
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // load user on startup
    useEffect(() => {
        const loadUser = async () => {
            try {
                // Check if we have a token (optional check before request)
                // But generally simpler to just try hitting /me endpoint
                const { data } = await axios.get('/api/v1/auth/me');
                if (data.success) {
                    setUser(data.data);
                }
            } catch (err) {
                // Not authenticated or token expired
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        loadUser();
    }, []);

    // Register User
    const register = async (userData) => {
        try {
            setError(null);
            const { data } = await axios.post('/api/v1/auth/register', userData);
            if (data.success) {
                // Assuming data.user is the user object, or we fetch it again
                // Based on our controller, it returns: { success: true, token, user: {...} }
                setUser(data.user);
                return data.user;
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
            throw err.response?.data?.error || 'Registration failed';
        }
    };

    // Login User
    const login = async (email, password) => {
        try {
            setError(null);
            const { data } = await axios.post('/api/v1/auth/login', { email, password });
            if (data.success) {
                setUser(data.user);
                return data.user;
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
            throw err.response?.data?.error || 'Login failed';
        }
    };

    // Logout User
    const logout = async () => {
        try {
            await axios.get('/api/v1/auth/logout');
            setUser(null);
        } catch (err) {
            console.error(err);
            setUser(null); // Client side logout anyway
        }
    };

    // value object
    const value = {
        user,
        loading,
        error,
        register,
        login,
        logout,
        isAuthenticated: !!user,
        isStudent: user?.role === 'student',
        isInstructor: user?.role === 'instructor',
        isAdmin: user?.role === 'admin',
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

// Custom Hook
export const useAuth = () => {
    return useContext(AuthContext);
};
