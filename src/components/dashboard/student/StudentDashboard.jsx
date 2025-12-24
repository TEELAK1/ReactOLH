import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, Award, TrendingUp, Play, CheckCircle, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const StudentDashboard = () => {
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        coursesEnrolled: 0,
        hoursLearned: 124,
        certificatesEarned: 0,
        averageProgress: 0
    });

    const [achievements] = useState([
        { id: 1, title: 'First Course', icon: '🎯', unlocked: true },
        { id: 2, title: 'Fast Learner', icon: '⚡', unlocked: true },
        { id: 3, title: 'Week Streak', icon: '🔥', unlocked: false },
        { id: 4, title: 'Course Master', icon: '🏆', unlocked: false }
    ]);

    // Fetch enrolled courses from API
    useEffect(() => {
        const fetchEnrollments = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get('/api/v1/enrollments/my-courses');
                if (data.success) {
                    setEnrolledCourses(data.data);

                    // Calculate stats
                    const totalProgress = data.data.reduce((sum, enrollment) => sum + enrollment.progress, 0);
                    const avgProgress = data.data.length > 0 ? Math.round(totalProgress / data.data.length) : 0;

                    setStats(prev => ({
                        ...prev,
                        coursesEnrolled: data.data.length,
                        averageProgress: avgProgress,
                        certificatesEarned: data.data.filter(e => e.progress === 100).length
                    }));
                }
            } catch (error) {
                console.error('Error fetching enrollments:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchEnrollments();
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
                        <h1>My Learning Dashboard</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Track your progress and continue learning</p>
                    </div>
                    <Link to="/courses" className="btn btn-primary">
                        <BookOpen size={18} />
                        Browse Courses
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                    <StatCard
                        icon={BookOpen}
                        label="Courses Enrolled"
                        value={stats.coursesEnrolled}
                        subtitle="Keep learning!"
                        color="#6366f1"
                    />
                    <StatCard
                        icon={Clock}
                        label="Hours Learned"
                        value={stats.hoursLearned}
                        subtitle="+8 this week"
                        color="#10b981"
                    />
                    <StatCard
                        icon={Award}
                        label="Certificates"
                        value={stats.certificatesEarned}
                        subtitle="Well done!"
                        color="#f59e0b"
                    />
                    <StatCard
                        icon={TrendingUp}
                        label="Avg Progress"
                        value={`${stats.averageProgress}%`}
                        subtitle="Doing great"
                        color="#ec4899"
                    />
                </div>

                {/* Continue Learning */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>Continue Learning</h2>
                        <p>Pick up where you left off</p>
                    </div>

                    <div className="enrolled-grid">
                        {enrolledCourses.map(enrollment => (
                            <div key={enrollment._id} className="enrolled-card">
                                <div className="enrolled-img-wrapper">
                                    <img src={enrollment.course?.image} alt={enrollment.course?.title} />
                                    <div className="play-overlay">
                                        <div className="play-button">
                                            <Play size={24} fill="white" />
                                        </div>
                                    </div>
                                </div>
                                <div className="enrolled-body">
                                    <h3 className="enrolled-title">{enrollment.course?.title}</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                                        by {enrollment.course?.instructor?.name || 'Unknown'}
                                    </p>

                                    <div className="progress-bar-container">
                                        <div
                                            className="progress-bar"
                                            style={{ width: `${enrollment.progress}%` }}
                                        ></div>
                                    </div>
                                    <p className="progress-text">{enrollment.progress}% Complete</p>

                                    <div style={{
                                        marginTop: '0.75rem',
                                        padding: '0.75rem',
                                        background: 'var(--bg-body)',
                                        borderRadius: '8px',
                                        fontSize: '0.85rem'
                                    }}>
                                        <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Next Lesson:</p>
                                        <p style={{ fontWeight: '500' }}>Module {enrollment.completedLessons + 1}</p>
                                    </div>

                                    <Link
                                        to={`/student/course/${enrollment.course?._id}/learn`}
                                        className="btn btn-primary"
                                        style={{ width: '100%', marginTop: '1rem', justifyContent: 'center' }}
                                    >
                                        <Play size={16} />
                                        Continue Learning
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Achievements */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2>Achievements</h2>
                        <p>Unlock badges as you learn</p>
                    </div>

                    <div className="achievements-grid">
                        {achievements.map(achievement => (
                            <div
                                key={achievement.id}
                                className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
                            >
                                <div className="achievement-icon">
                                    {achievement.icon}
                                </div>
                                <h4>{achievement.title}</h4>
                                {achievement.unlocked && (
                                    <CheckCircle size={16} color="#10b981" style={{ marginTop: '0.5rem' }} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
