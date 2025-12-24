import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Users, Clock, Globe, CheckCircle, PlayCircle } from 'lucide-react';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

/**
 * Course Detail Page
 * 
 * Uses 'useParams' to get the course ID from the URL.
 */
const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    const [units, setUnits] = useState([]);

    // Fetch course details and curriculum from API
    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                setLoading(true);
                const [courseRes, unitsRes] = await Promise.all([
                    axios.get(`/api/v1/courses/${id}`),
                    axios.get(`/api/v1/courses/${id}/units`)
                ]);

                if (courseRes.data.success) {
                    setCourse(courseRes.data.data);
                }

                if (unitsRes.data.success) {
                    // Fetch lessons for each unit for the preview
                    const unitsWithLessons = await Promise.all(
                        unitsRes.data.data.map(async (unit) => {
                            const lessonRes = await axios.get(`/api/v1/units/${unit._id}/lessons`);
                            return { ...unit, lessons: lessonRes.data.data };
                        })
                    );
                    setUnits(unitsWithLessons);
                }
            } catch (error) {
                console.error('Error fetching course data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourseData();
    }, [id]);

    // Handler for Enroll button
    const handleEnroll = async () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            setIsEnrolling(true);
            const { data } = await axios.post('/api/v1/enrollments', { courseId: course._id });

            if (data.success) {
                alert('🎉 Successfully enrolled! Redirecting to your dashboard...');
                navigate('/student/dashboard');
            }
        } catch (error) {
            const errorMsg = error.response?.data?.error || 'Enrollment failed';
            if (errorMsg === 'Already enrolled in this course') {
                alert('You are already enrolled in this course!');
                navigate('/student/dashboard');
            } else {
                alert(`Error: ${errorMsg}`);
            }
        } finally {
            setIsEnrolling(false);
        }
    };

    // 3. Handle Loading and Not Found
    if (loading) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '5rem' }}>
                <div className="loading-spinner" style={{ margin: '0 auto' }}></div>
                <h3 style={{ marginTop: '1rem' }}>Loading course details...</h3>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '5rem' }}>
                <h2>Course not found</h2>
                <Link to="/courses" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Back to Courses
                </Link>
            </div>
        );
    }

    const instructorName = typeof course.instructor === 'object' ? course.instructor?.name : course.instructor;

    return (
        <div className="course-detail-page">
            {/* Hero / Header Area */}
            <div className="course-header-banner">
                <div className="container course-header-content">
                    <div className="course-badge">{course.category}</div>
                    <h1 className="course-title-large">{course.title}</h1>
                    <p className="course-desc-large">{course.description}</p>

                    <div className="course-meta-large">
                        <div className="meta-item">
                            <Star size={20} fill="#fbbf24" color="#fbbf24" />
                            <span>{course.rating} Rating</span>
                        </div>
                        <div className="meta-item">
                            <Users size={20} />
                            <span>{(course.students || 0).toLocaleString()} Students</span>
                        </div>
                        <div className="meta-item">
                            <Globe size={20} />
                            <span>English</span>
                        </div>
                    </div>

                    <div className="course-instructor-large">
                        <span>Created by <span className="text-highlight">{instructorName}</span></span>
                    </div>
                </div>
            </div>

            <div className="container course-body">
                <div className="course-main">
                    <div className="section-card">
                        <h2>Course Description</h2>
                        <div style={{ lineHeight: '1.6', color: 'var(--text-main)' }}>
                            {course.description}
                        </div>
                    </div>

                    <div className="section-card">
                        <h2>Course Content</h2>
                        <div className="curriculum-preview" style={{ marginTop: '1.5rem' }}>
                            {units.length > 0 ? (
                                units.map((unit, uIdx) => (
                                    <div key={unit._id} className="detail-unit-item" style={{ marginBottom: '1rem' }}>
                                        <div style={{
                                            background: 'var(--bg-body)',
                                            padding: '1rem',
                                            borderRadius: '8px',
                                            fontWeight: '600',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            border: '1px solid var(--border-color)'
                                        }}>
                                            <span>Unit {uIdx + 1}: {unit.title}</span>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{unit.lessons?.length || 0} lessons</span>
                                        </div>
                                        <div style={{ padding: '0.5rem 1rem' }}>
                                            {unit.lessons?.map((lesson, lIdx) => (
                                                <div key={lesson._id} style={{
                                                    padding: '0.75rem 0',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '1rem',
                                                    borderBottom: lIdx === unit.lessons.length - 1 ? 'none' : '1px solid var(--border-color)',
                                                    fontSize: '0.9rem'
                                                }}>
                                                    <PlayCircle size={16} color="var(--text-muted)" />
                                                    <span>{lesson.title}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p style={{ color: 'var(--text-muted)' }}>No curriculum posted yet.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar Card (Floating) */}
                <div className="course-sidebar">
                    <div className="enroll-card">
                        <img src={course.image} alt={course.title} className="enroll-img" />
                        <div className="enroll-body">
                            <div className="price-tag">${course.price}</div>
                            <Button
                                variant="primary"
                                size="lg"
                                className="w-full"
                                onClick={handleEnroll}
                                disabled={isEnrolling}
                            >
                                {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
                            </Button>
                            <Button variant="outline" className="w-full" style={{ marginTop: '0.5rem' }}>
                                Preview
                            </Button>

                            <p className="guarantee-text">30-Day Money-Back Guarantee</p>

                            <div className="course-includes">
                                <h4>This course includes:</h4>
                                <ul>
                                    <li><Clock size={16} /> 45 hours on-demand video</li>
                                    <li><Globe size={16} /> Full lifetime access</li>
                                    <li><Users size={16} /> Certificate of completion</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
