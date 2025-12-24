import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, Search, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';

/**
 * Navbar Component
 * 
 * Responsibilities:
 * 1. Display the Brand Logo
 * 2. Provide navigation links (Home, Courses)
 * 3. Show User actions (Search, Login/Dashboard/Logout)
 * 
 * Note: We are using "Glassmorphism" effect for a modern look.
 */
const Navbar = () => {
    // useLocation is a Hook that tells us which URL we are currently on.
    // We can use this to "highlight" the active link.
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // Helper function to check if a link is active
    const isActive = (path) => location.pathname === path;

    // Helper to get dashboard link based on role
    const getDashboardLink = () => {
        if (user?.role === 'admin') return '/admin/dashboard';
        if (user?.role === 'instructor') return '/instructor/dashboard';
        return '/student/dashboard';
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                {/* 1. Logo Section */}
                <Link to="/" className="brand">
                    <div className="logo-icon">
                        <BookOpen size={24} color="white" />
                    </div>
                    <span className="brand-name">LearningHub</span>
                </Link>

                {/* 2. Navigation Links (Desktop) */}
                <div className="nav-links">
                    <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
                        Home
                    </Link>
                    <Link to="/courses" className={`nav-link ${isActive('/courses') ? 'active' : ''}`}>
                        Courses
                    </Link>
                </div>

                {/* 3. Action Buttons */}
                <div className="nav-actions">
                    <ThemeToggle />

                    <button
                        className="icon-btn"
                        onClick={() => navigate('/courses')}
                        title="Search Courses"
                    >
                        <Search size={20} />
                    </button>

                    {user ? (
                        // LOGGED IN VIEW
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <Link to={getDashboardLink()} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                <LayoutDashboard size={16} />
                                <span>Dashboard</span>
                            </Link>

                            <Link to="/profile" className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <div style={{
                                    width: '35px', height: '35px', borderRadius: '50%', background: 'var(--primary)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white'
                                }}>
                                    {user.name.charAt(0)}
                                </div>
                            </Link>

                            <button onClick={handleLogout} className="icon-btn" title="Logout">
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        // GUEST VIEW
                        <Link to="/login" className="btn btn-primary">
                            <User size={18} />
                            <span>Login</span>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
