import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    Play,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    Menu,
    X,
    ArrowLeft,
    Clock,
    FileText,
    MessageSquare,
    Download,
    HelpCircle
} from 'lucide-react';
import axios from 'axios';
import Button from '../../components/common/Button';

const CoursePlayer = () => {
    const { id: courseId } = useParams();
    const navigate = useNavigate();

    const [enrollment, setEnrollment] = useState(null);
    const [units, setUnits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentLesson, setCurrentLesson] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('description');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [enrollRes, unitsRes] = await Promise.all([
                    axios.get('/api/v1/enrollments/my-courses'),
                    axios.get(`/api/v1/courses/${courseId}/units`)
                ]);

                if (enrollRes.data.success) {
                    const found = enrollRes.data.data.find(e => e.course._id === courseId);
                    if (found) {
                        setEnrollment(found);
                    } else {
                        navigate('/courses/' + courseId);
                        return;
                    }
                }

                if (unitsRes.data.success) {
                    const unitsWithLessons = await Promise.all(
                        unitsRes.data.data.map(async (unit) => {
                            const lessonRes = await axios.get(`/api/v1/units/${unit._id}/lessons`);
                            return { ...unit, lessons: lessonRes.data.data };
                        })
                    );
                    setUnits(unitsWithLessons);

                    if (unitsWithLessons.length > 0 && unitsWithLessons[0].lessons.length > 0) {
                        // Fetch full lesson details (including materials) for the first lesson
                        const lessonDetails = await axios.get(`/api/v1/lessons/${unitsWithLessons[0].lessons[0]._id}`);
                        setCurrentLesson(lessonDetails.data.data);
                    }
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [courseId, navigate]);

    const handleLessonSelect = async (lesson) => {
        try {
            const { data } = await axios.get(`/api/v1/lessons/${lesson._id}`);
            setCurrentLesson(data.data);
            if (window.innerWidth < 768) setSidebarOpen(false);
        } catch (error) {
            console.error('Error fetching lesson:', error);
        }
    };

    const handleLessonComplete = async () => {
        if (!enrollment || !currentLesson) return;

        const totalLessons = units.reduce((acc, u) => acc + (u.lessons?.length || 0), 0);
        const newCompleted = Math.min(enrollment.completedLessons + 1, totalLessons);
        const newProgress = Math.round((newCompleted / (totalLessons || 1)) * 100);

        try {
            const { data } = await axios.put(`/api/v1/enrollments/${enrollment._id}/progress`, {
                completedLessons: newCompleted,
                progress: newProgress
            });

            if (data.success) {
                setEnrollment(prev => ({
                    ...prev,
                    completedLessons: newCompleted,
                    progress: newProgress
                }));
                alert('Lesson marked as completed!');
            }
        } catch (error) {
            console.error('Error updating progress:', error);
        }
    };

    if (loading) return <div className="loading-screen">Loading Player...</div>;
    if (!enrollment) return <div className="error-screen">Enrollment not found</div>;

    return (
        <div className="course-player">
            {/* Player Header */}
            <div className="player-header">
                <div className="player-header-left">
                    <Link to="/student/dashboard" className="btn-icon">
                        <ArrowLeft size={20} />
                    </Link>
                    <div className="player-course-info">
                        <h2>{enrollment.course.title}</h2>
                        <div className="player-progress-mini">
                            <div className="progress-bar-container" style={{ width: '100px', height: '6px' }}>
                                <div className="progress-bar" style={{ width: `${enrollment.progress}%` }}></div>
                            </div>
                            <span>{enrollment.progress}% Complete</span>
                        </div>
                    </div>
                </div>
                <div className="player-header-right">
                    <Button variant="outline" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
                        {sidebarOpen ? 'Close Content' : 'Course Content'}
                    </Button>
                </div>
            </div>

            <div className="player-container">
                {/* Main Viewport */}
                <div className="video-viewport">
                    {currentLesson ? (
                        <>
                            <div className="video-placeholder">
                                {currentLesson.videoUrl ? (
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={currentLesson.videoUrl.includes('youtube.com')
                                            ? currentLesson.videoUrl.replace('watch?v=', 'embed/')
                                            : currentLesson.videoUrl}
                                        title={currentLesson.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                ) : (
                                    <div className="video-inner">
                                        <FileText size={64} color="var(--primary)" />
                                        <h3>{currentLesson.title}</h3>
                                        <p>This lesson is text-based. See description below.</p>
                                    </div>
                                )}
                            </div>

                            <div className="video-bottom-nav">
                                <Button variant="outline">
                                    <ChevronLeft size={18} />
                                    Previous
                                </Button>
                                <Button variant="primary" onClick={handleLessonComplete}>
                                    Mark as Completed
                                    <CheckCircle size={18} />
                                </Button>
                                <Button variant="outline">
                                    Next
                                    <ChevronRight size={18} />
                                </Button>
                            </div>

                            <div className="lesson-details">
                                <div className="lesson-tabs">
                                    {['description', 'resources', 'quiz'].map(tab => (
                                        <button
                                            key={tab}
                                            className={`lesson-tab ${activeTab === tab ? 'active' : ''}`}
                                            onClick={() => setActiveTab(tab)}
                                        >
                                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                        </button>
                                    ))}
                                </div>
                                <div className="lesson-content-panel">
                                    {activeTab === 'description' && (
                                        <div className="lesson-text-content">
                                            <h3>{currentLesson.title}</h3>
                                            <div style={{ marginTop: '1rem', lineHeight: '1.7' }} dangerouslySetInnerHTML={{ __html: currentLesson.content }}></div>
                                        </div>
                                    )}
                                    {activeTab === 'resources' && (
                                        <div className="resources-list" style={{ display: 'grid', gap: '1rem' }}>
                                            {currentLesson.materials && currentLesson.materials.length > 0 ? (
                                                currentLesson.materials.map(m => (
                                                    <a key={m._id} href={m.url} target="_blank" rel="noopener noreferrer" className="resource-item">
                                                        <div className="resource-icon">
                                                            {m.type === 'pdf' ? <FileText size={20} /> : <Download size={20} />}
                                                        </div>
                                                        <div className="resource-info">
                                                            <p className="resource-name">{m.title}</p>
                                                            <span className="resource-type">{m.type.toUpperCase()} File</span>
                                                        </div>
                                                    </a>
                                                ))
                                            ) : (
                                                <div className="empty-state-sm">No downloadable materials for this lesson.</div>
                                            )}
                                        </div>
                                    )}
                                    {activeTab === 'quiz' && (
                                        <div className="quiz-section">
                                            {currentLesson.questions && currentLesson.questions.length > 0 ? (
                                                <div>
                                                    <HelpCircle size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                                                    <h3>Knowledge Check</h3>
                                                    <p>Test your understanding of this lesson with {currentLesson.questions.length} questions.</p>
                                                    <Button variant="primary" style={{ marginTop: '1.5rem' }}>Start Lesson Quiz</Button>
                                                </div>
                                            ) : (
                                                <div className="empty-state-sm">No quiz available for this lesson.</div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{ padding: '5rem', textAlign: 'center' }}>
                            <Play size={48} color="var(--border-color)" />
                            <h3>Ready to learn?</h3>
                            <p>Select a lesson from the sidebar to begin.</p>
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                {sidebarOpen && (
                    <div className="course-content-sidebar">
                        <div className="sidebar-header">
                            <h3>Course Content</h3>
                        </div>
                        <div className="syllabus-scroll">
                            {units.map((unit, uIdx) => (
                                <div key={unit._id} className="unit-group">
                                    <div className="unit-label-bar">
                                        Unit {uIdx + 1}: {unit.title}
                                    </div>
                                    {unit.lessons.map((lesson, lIdx) => (
                                        <div
                                            key={lesson._id}
                                            className={`syllabus-lesson-item ${currentLesson?._id === lesson._id ? 'active' : ''}`}
                                            onClick={() => handleLessonSelect(lesson)}
                                        >
                                            <div className="lesson-check">
                                                <div className="lesson-number">{lIdx + 1}</div>
                                            </div>
                                            <div className="lesson-info">
                                                <p className="lesson-name">{lesson.title}</p>
                                                <div className="lesson-meta-mini">
                                                    {lesson.type === 'video' ? <Play size={12} /> : <FileText size={12} />}
                                                    <span>{lesson.duration}m</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <style jsx="true">{`
                .course-player {
                    height: 100vh;
                    display: flex;
                    flex-direction: column;
                    background: var(--bg-body);
                }
                .player-header {
                    height: 70px;
                    background: var(--bg-card);
                    border-bottom: 1px solid var(--border-color);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    padding: 0 1.5rem;
                }
                .player-header-left {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }
                .player-course-info h2 {
                    font-size: 1.1rem;
                    margin-bottom: 0.25rem;
                }
                .player-progress-mini {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    font-size: 0.75rem;
                    color: var(--text-muted);
                }
                .player-container {
                    flex: 1;
                    display: flex;
                    overflow: hidden;
                }
                .video-viewport {
                    flex: 1;
                    overflow-y: auto;
                    padding-bottom: 4rem;
                }
                .video-placeholder {
                    width: 100%;
                    aspect-ratio: 16/9;
                    background: #111;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                }
                .video-inner {
                    text-align: center;
                }
                .video-bottom-nav {
                    padding: 1rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    background: var(--bg-card);
                    border-bottom: 1px solid var(--border-color);
                }
                .lesson-details {
                    max-width: 900px;
                    margin: 2rem auto;
                    padding: 0 1.5rem;
                }
                .lesson-tabs {
                    display: flex;
                    border-bottom: 1px solid var(--border-color);
                    margin-bottom: 2rem;
                }
                .lesson-tab {
                    padding: 1rem 2rem;
                    background: none;
                    border: none;
                    color: var(--text-muted);
                    font-weight: 600;
                    cursor: pointer;
                    position: relative;
                }
                .lesson-tab.active {
                    color: var(--primary);
                }
                .lesson-tab.active::after {
                    content: '';
                    position: absolute;
                    bottom: -1px;
                    left: 0;
                    width: 100%;
                    height: 3px;
                    background: var(--primary);
                    border-radius: 3px 3px 0 0;
                }
                .course-content-sidebar {
                    width: 380px;
                    background: var(--bg-card);
                    border-left: 1px solid var(--border-color);
                    display: flex;
                    flex-direction: column;
                }
                .unit-label-bar {
                    padding: 0.75rem 1.5rem;
                    background: var(--bg-body);
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    color: var(--text-muted);
                    border-bottom: 1px solid var(--border-color);
                }
                .sidebar-header {
                    padding: 1.5rem;
                    border-bottom: 1px solid var(--border-color);
                }
                .syllabus-scroll {
                    flex: 1;
                    overflow-y: auto;
                }
                .syllabus-lesson-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem 1.5rem;
                    cursor: pointer;
                    border-bottom: 1px solid var(--bg-body);
                }
                .syllabus-lesson-item:hover {
                    background: var(--bg-body);
                }
                .syllabus-lesson-item.active {
                    background: var(--primary-light);
                    border-left: 4px solid var(--primary);
                }
                .lesson-number {
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    border: 1px solid var(--border-color);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.7rem;
                }
                .lesson-name {
                    font-size: 0.9rem;
                    font-weight: 500;
                    margin-bottom: 0.25rem;
                }
                .lesson-meta-mini {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.7rem;
                    color: var(--text-muted);
                }
                .resource-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem;
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    text-decoration: none;
                    color: inherit;
                    transition: all 0.2s;
                }
                .resource-item:hover {
                    border-color: var(--primary);
                    background: var(--primary-light);
                }
                .resource-icon {
                    color: var(--primary);
                }
                .resource-name {
                    font-weight: 600;
                }
                .resource-type {
                    font-size: 0.7rem;
                    color: var(--text-muted);
                }
                .empty-state-sm {
                   text-align: center;
                   padding: 2rem;
                   color: var(--text-muted);
                   font-size: 0.9rem;
                }
            `}</style>
        </div>
    );
};

export default CoursePlayer;
