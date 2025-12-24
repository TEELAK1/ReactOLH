import React, { useState, useEffect } from 'react';
import { BookOpen, Users, TrendingUp, Plus, Edit, Eye, BarChart2, DollarSign, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const InstructorDashboard = () => {
    const [myCourses, setMyCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalStudents: 0,
        totalRevenue: 0,
        averageRating: 0,
        completionRate: 0
    });

    useEffect(() => {
        const fetchInstructorData = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get('/api/v1/courses/instructor/my-courses');
                if (data.success) {
                    setMyCourses(data.data);

                    // Calculate stats from courses
                    const students = data.data.reduce((acc, course) => acc + (course.students || 0), 0);
                    const revenue = data.data.reduce((acc, course) => acc + (course.students * course.price || 0), 0);
                    const ratings = data.data.filter(c => c.rating > 0);
                    const avgRating = ratings.length > 0
                        ? (ratings.reduce((acc, c) => acc + c.rating, 0) / ratings.length).toFixed(1)
                        : 0;

                    setStats({
                        totalStudents: students,
                        totalRevenue: revenue,
                        averageRating: avgRating,
                        completionRate: data.data.length > 0 ? 75 : 0
                    });
                }
            } catch (error) {
                console.error('Error fetching instructor courses:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchInstructorData();
    }, []);

    const StatCard = ({ icon: Icon, label, value, subtitle, color }) => (
        <div className="stat-card">
            <div className="stat-icon" style={{ background: `${color}15`, color }}>
                <Icon size={24} />
            </div>
            <div className="stat-content">
                <p className="stat-label">{label}</p>
                <h3 className="stat-value">{value}</h3>
                {subtitle && <span className="stat-subtitle">{subtitle}</span>}
            </div>
        </div>
    );

    return (
        <div className="dashboard-container">
            <div className="container">
                {/* Header */}
                <div className="dashboard-header">
                    <div>
                        <h1>Instructor Dashboard</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage your courses and track performance</p>
                    </div>
                    <Link to="/instructor/create-course" className="btn btn-primary">
                        <Plus size={18} />
                        Create New Course
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                    <StatCard
                        icon={Users}
                        label="Total Students"
                        value={stats.totalStudents.toLocaleString()}
                        subtitle="Across all courses"
                        color="#6366f1"
                    />
                    <StatCard
                        icon={DollarSign}
                        label="Total Revenue"
                        value={`$${(stats.totalRevenue / 1000).toFixed(1)}k`}
                        subtitle="+12% from last month"
                        color="#10b981"
                    />
                    <StatCard
                        icon={TrendingUp}
                        label="Average Rating"
                        value={stats.averageRating}
                        subtitle="Overall rating"
                        color="#f59e0b"
                    />
                    <StatCard
                        icon={BarChart2}
                        label="Completion Rate"
                        value={`${stats.completionRate}%`}
                        subtitle="Student progress"
                        color="#ec4899"
                    />
                </div>

                {/* My Courses */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>My Courses</h2>
                        <p>{myCourses.length} total courses</p>
                    </div>

                    <div className="courses-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
                        {loading ? (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
                                <h3>Loading your courses...</h3>
                            </div>
                        ) : myCourses.length > 0 ? (
                            myCourses.map(course => (
                                <div key={course._id} className="instructor-course-card">
                                    <div className="course-thumbnail">
                                        <img src={course.image} alt={course.title} />
                                        <span className={`status-badge ${course.status}`}>
                                            {course.status}
                                        </span>
                                    </div>
                                    <div className="course-card-body">
                                        <h3>{course.title}</h3>

                                        <div className="course-stats-row">
                                            <div className="stat-item">
                                                <Users size={16} />
                                                <span>{course.students} students</span>
                                            </div>
                                            {course.status === 'published' && (
                                                <>
                                                    <div className="stat-item">
                                                        <TrendingUp size={16} />
                                                        <span>{course.rating} rating</span>
                                                    </div>
                                                    <div className="stat-item">
                                                        <DollarSign size={16} />
                                                        <span>${(course.students * course.price / 1000).toFixed(1)}k</span>
                                                    </div>
                                                </>
                                            )}
                                        </div>

                                        <div className="course-actions">
                                            <Link to={`/instructor/course/${course._id}/content`} className="btn btn-primary btn-sm">
                                                <Layout size={14} />
                                                Curriculum
                                            </Link>
                                            <Link to={`/instructor/edit-course/${course._id}`} className="btn btn-outline btn-sm">
                                                <Edit size={14} />
                                                Edit
                                            </Link>
                                            <Link to={`/courses/${course._id}`} className="btn btn-outline btn-sm">
                                                <Eye size={14} />
                                                View
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
                                <h3>No courses created yet</h3>
                                <Link to="/instructor/create-course" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                                    Create Your First Course
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorDashboard;
