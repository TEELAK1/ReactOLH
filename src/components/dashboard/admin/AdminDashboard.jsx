import React, { useState } from 'react';
import { Users, BookOpen, TrendingUp, DollarSign, UserCheck, Award, BarChart3, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [stats] = useState({
        totalUsers: 1248,
        totalCourses: 56,
        activeCourses: 42,
        totalRevenue: 124500,
        newUsersThisMonth: 156,
        coursesPublishedThisMonth: 8
    });

    const [recentUsers] = useState([
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'student', joinedAt: '2 hours ago' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'instructor', joinedAt: '5 hours ago' },
        { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'student', joinedAt: '1 day ago' },
        { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', role: 'instructor', joinedAt: '2 days ago' }
    ]);

    const StatCard = ({ icon: Icon, label, value, change, color }) => (
        <div className="stat-card">
            <div className="stat-icon" style={{ background: `${color}15`, color }}>
                <Icon size={24} />
            </div>
            <div className="stat-content">
                <p className="stat-label">{label}</p>
                <h3 className="stat-value">{value}</h3>
                {change && (
                    <span className={`stat-change ${change > 0 ? 'positive' : 'negative'}`}>
                        {change > 0 ? '+' : ''}{change}% from last month
                    </span>
                )}
            </div>
        </div>
    );

    return (
        <div className="dashboard-container">
            <div className="container">
                {/* Header */}
                <div className="dashboard-header">
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage your platform effectively</p>
                    </div>
                    <button className="btn btn-primary">
                        <Settings size={18} />
                        Settings
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                    <StatCard
                        icon={Users}
                        label="Total Users"
                        value={stats.totalUsers.toLocaleString()}
                        change={12.5}
                        color="#6366f1"
                    />
                    <StatCard
                        icon={BookOpen}
                        label="Total Courses"
                        value={stats.totalCourses}
                        change={8.2}
                        color="#ec4899"
                    />
                    <StatCard
                        icon={TrendingUp}
                        label="Active Courses"
                        value={stats.activeCourses}
                        change={5.1}
                        color="#10b981"
                    />
                    <StatCard
                        icon={DollarSign}
                        label="Total Revenue"
                        value={`$${(stats.totalRevenue / 1000).toFixed(1)}k`}
                        change={15.3}
                        color="#f59e0b"
                    />
                </div>

                {/* Main Content Grid */}
                <div className="dashboard-grid">
                    {/* Recent Users */}
                    <div className="dashboard-card">
                        <div className="card-header">
                            <h2>Recent Users</h2>
                            <a href="#" className="view-all-link">View All</a>
                        </div>
                        <div className="users-list">
                            {recentUsers.map(user => (
                                <div key={user.id} className="user-item">
                                    <div className="user-avatar">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div className="user-info">
                                        <h4>{user.name}</h4>
                                        <p>{user.email}</p>
                                    </div>
                                    <div className="user-meta">
                                        <span className={`role-badge ${user.role}`}>{user.role}</span>
                                        <span className="time-ago">{user.joinedAt}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="dashboard-card">
                        <div className="card-header">
                            <h2>This Month</h2>
                            <BarChart3 size={20} color="var(--text-muted)" />
                        </div>
                        <div className="quick-stats">
                            <div className="quick-stat-item">
                                <UserCheck size={20} color="#10b981" />
                                <div>
                                    <p className="quick-stat-value">{stats.newUsersThisMonth}</p>
                                    <p className="quick-stat-label">New Users</p>
                                </div>
                            </div>
                            <div className="quick-stat-item">
                                <Award size={20} color="#f59e0b" />
                                <div>
                                    <p className="quick-stat-value">{stats.coursesPublishedThisMonth}</p>
                                    <p className="quick-stat-label">Courses Published</p>
                                </div>
                            </div>
                            <div className="quick-stat-item">
                                <TrendingUp size={20} color="#6366f1" />
                                <div>
                                    <p className="quick-stat-value">94.2%</p>
                                    <p className="quick-stat-label">Platform Health</p>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div style={{ marginTop: '2rem' }}>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Quick Actions</h3>
                            <Link to="/admin/users" className="btn btn-outline" style={{ width: '100%', marginBottom: '0.75rem', textDecoration: 'none' }}>
                                <Users size={16} />
                                Manage Users
                            </Link>
                            <Link to="/courses" className="btn btn-outline" style={{ width: '100%', marginBottom: '0.75rem', textDecoration: 'none' }}>
                                <BookOpen size={16} />
                                Manage Courses
                            </Link>
                            <Link to="/admin/certificates" className="btn btn-outline" style={{ width: '100%', marginBottom: '0.75rem', textDecoration: 'none' }}>
                                <Award size={16} />
                                Manage Certificates
                            </Link>
                            <button className="btn btn-outline" style={{ width: '100%' }}>
                                <BarChart3 size={16} />
                                View Reports
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
