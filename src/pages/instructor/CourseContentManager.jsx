import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    Plus,
    GripVertical,
    Edit2,
    Trash2,
    FileText,
    Video,
    HelpCircle,
    File,
    ChevronDown,
    ChevronUp,
    MoreVertical,
    Save,
    X,
    Layout,
    Eye
} from 'lucide-react';
import axios from 'axios';
import Button from '../../components/common/Button';

const CourseContentManager = () => {
    const { id: courseId } = useParams();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [units, setUnits] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal states
    const [showUnitModal, setShowUnitModal] = useState(false);
    const [showLessonModal, setShowLessonModal] = useState(false);

    const [currentUnit, setCurrentUnit] = useState({ title: '', description: '', order: 0 });
    const [currentLesson, setCurrentLesson] = useState({
        title: '',
        content: '',
        type: 'video',
        videoUrl: '',
        duration: 0,
        unitId: ''
    });

    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [expandedUnits, setExpandedUnits] = useState({});

    useEffect(() => {
        fetchCourseData();
    }, [courseId]);

    const fetchCourseData = async () => {
        try {
            setLoading(true);
            const [courseRes, unitsRes] = await Promise.all([
                axios.get(`/api/v1/courses/${courseId}`),
                axios.get(`/api/v1/courses/${courseId}/units`)
            ]);

            if (courseRes.data.success) setCourse(courseRes.data.data);
            if (unitsRes.data.success) {
                // For each unit, fetch its lessons
                const unitsWithLessons = await Promise.all(
                    unitsRes.data.data.map(async (unit) => {
                        const lessonRes = await axios.get(`/api/v1/units/${unit._id}/lessons`);
                        return { ...unit, lessons: lessonRes.data.data };
                    })
                );
                setUnits(unitsWithLessons);
            }
        } catch (error) {
            console.error('Error fetching content:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleUnit = (unitId) => {
        setExpandedUnits(prev => ({ ...prev, [unitId]: !prev[unitId] }));
    };

    // --- Unit CRUD ---
    const handleUnitSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await axios.put(`/api/v1/units/${editId}`, currentUnit);
            } else {
                await axios.post(`/api/v1/courses/${courseId}/units`, currentUnit);
            }
            setShowUnitModal(false);
            fetchCourseData();
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to save unit');
        }
    };

    const handleEditUnit = (unit) => {
        setIsEditing(true);
        setEditId(unit._id);
        setCurrentUnit({ title: unit.title, description: unit.description, order: unit.order });
        setShowUnitModal(true);
    };

    const handleDeleteUnit = async (unitId) => {
        if (!window.confirm('Delete unit and all its lessons?')) return;
        try {
            await axios.delete(`/api/v1/units/${unitId}`);
            fetchCourseData();
        } catch (error) {
            alert('Delete failed');
        }
    };

    // --- Lesson CRUD ---
    const handleAddLesson = (unitId) => {
        setIsEditing(false);
        setEditId(null);
        setCurrentLesson({
            title: '',
            content: '',
            type: 'video',
            videoUrl: '',
            duration: 0,
            unitId: unitId
        });
        setShowLessonModal(true);
    };

    const handleLessonSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await axios.put(`/api/v1/lessons/${editId}`, currentLesson);
            } else {
                await axios.post(`/api/v1/units/${currentLesson.unitId}/lessons`, currentLesson);
            }
            setShowLessonModal(false);
            fetchCourseData();
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to save lesson');
        }
    };

    const handleEditLesson = (lesson) => {
        setIsEditing(true);
        setEditId(lesson._id);
        setCurrentLesson({
            title: lesson.title,
            content: lesson.content,
            type: lesson.type,
            videoUrl: lesson.videoUrl,
            duration: lesson.duration,
            unitId: lesson.unit
        });
        setShowLessonModal(true);
    };

    const handleDeleteLesson = async (lessonId) => {
        if (!window.confirm('Delete lesson?')) return;
        try {
            await axios.delete(`/api/v1/lessons/${lessonId}`);
            fetchCourseData();
        } catch (error) {
            alert('Delete failed');
        }
    };

    if (loading) return <div className="loading-screen">Loading Curriculum...</div>;

    return (
        <div className="curriculum-manager">
            <div className="container" style={{ maxWidth: '1000px', padding: '2rem' }}>
                <div className="dashboard-header">
                    <div>
                        <Link to="/instructor/dashboard" className="text-link" style={{ fontSize: '0.875rem', display: 'block', marginBottom: '0.5rem' }}>
                            ← Back to Dashboard
                        </Link>
                        <h1>Course Curriculum</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage units and lessons for: <strong>{course?.title}</strong></p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <Button variant="outline" onClick={() => navigate(`/courses/${courseId}`)}>
                            <Eye size={18} /> Preview
                        </Button>
                        <Button variant="primary" onClick={() => { setIsEditing(false); setCurrentUnit({ title: '', description: '', order: units.length }); setShowUnitModal(true); }}>
                            <Plus size={18} /> Add Unit
                        </Button>
                    </div>
                </div>

                <div className="curriculum-list" style={{ marginTop: '2rem', display: 'grid', gap: '1.5rem' }}>
                    {units.length > 0 ? (
                        units.map((unit, index) => (
                            <div key={unit._id} className="unit-container">
                                <div className="unit-header-admin">
                                    <div className="unit-info-left" onClick={() => toggleUnit(unit._id)}>
                                        <GripVertical size={18} color="var(--text-muted)" />
                                        <span className="unit-number">Unit {index + 1}</span>
                                        <h3 className="unit-title-text">{unit.title}</h3>
                                        {expandedUnits[unit._id] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                    </div>
                                    <div className="unit-actions">
                                        <button className="icon-btn" onClick={() => handleEditUnit(unit)}><Edit2 size={16} /></button>
                                        <button className="icon-btn" onClick={() => handleDeleteUnit(unit._id)}><Trash2 size={16} /></button>
                                        <Button size="sm" variant="outline" onClick={() => handleAddLesson(unit._id)}>
                                            <Plus size={14} /> Add Lesson
                                        </Button>
                                    </div>
                                </div>

                                {expandedUnits[unit._id] && (
                                    <div className="lessons-container">
                                        {unit.lessons && unit.lessons.length > 0 ? (
                                            unit.lessons.map((lesson, lIndex) => (
                                                <div key={lesson._id} className="lesson-item-admin">
                                                    <div className="lesson-info-left">
                                                        <GripVertical size={16} color="var(--text-muted)" />
                                                        {lesson.type === 'video' ? <Video size={16} /> : <FileText size={16} />}
                                                        <span>{lIndex + 1}. {lesson.title}</span>
                                                    </div>
                                                    <div className="lesson-actions">
                                                        <button className="icon-btn-sm" onClick={() => handleEditLesson(lesson)}><Edit2 size={14} /></button>
                                                        <button className="icon-btn-sm" onClick={() => handleDeleteLesson(lesson._id)}><Trash2 size={14} /></button>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="empty-state-sm">No lessons in this unit.</div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="section-card" style={{ textAlign: 'center', padding: '4rem' }}>
                            <Layout size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
                            <h3>No content yet</h3>
                            <p>Start by adding your first unit to organize your course.</p>
                            <Button variant="primary" style={{ marginTop: '1.5rem', marginInline: 'auto' }} onClick={() => setShowUnitModal(true)}>
                                Add Your First Unit
                            </Button>
                        </div>
                    )}
                </div>

                {/* Quizzes & Materials (Placeholder CTAs) */}
                <div style={{ marginTop: '3rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                    <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                        <div className="section-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'pointer' }}>
                            <div className="stat-icon" style={{ background: '#6366f115', color: '#6366f1' }}>
                                <HelpCircle size={28} />
                            </div>
                            <div>
                                <h3>Manage Course Quiz</h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Create an assessment for the entire course.</p>
                            </div>
                        </div>
                        <div className="section-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'pointer' }}>
                            <div className="stat-icon" style={{ background: '#10b98115', color: '#10b981' }}>
                                <File size={28} />
                            </div>
                            <div>
                                <h3>Shared Materials</h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Upload PDFs, docs and useful links.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Unit Modal */}
            {showUnitModal && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: '500px' }}>
                        <div className="modal-header">
                            <h2>{isEditing ? 'Edit Unit' : 'Add New Unit'}</h2>
                            <button onClick={() => setShowUnitModal(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleUnitSubmit}>
                            <div className="form-group">
                                <label>Unit Title</label>
                                <input
                                    type="text"
                                    value={currentUnit.title}
                                    onChange={(e) => setCurrentUnit({ ...currentUnit, title: e.target.value })}
                                    required
                                    className="search-input"
                                    style={{ width: '100%', paddingLeft: '1rem' }}
                                />
                            </div>
                            <div className="form-group">
                                <label>Description (Optional)</label>
                                <textarea
                                    value={currentUnit.description}
                                    onChange={(e) => setCurrentUnit({ ...currentUnit, description: e.target.value })}
                                    className="search-input"
                                    style={{ width: '100%', paddingLeft: '1rem', minHeight: '80px' }}
                                />
                            </div>
                            <div className="modal-footer">
                                <Button variant="outline" type="button" onClick={() => setShowUnitModal(false)}>Cancel</Button>
                                <Button variant="primary" type="submit">save</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Lesson Modal */}
            {showLessonModal && (
                <div className="modal-overlay">
                    <div className="modal-content" style={{ maxWidth: '600px' }}>
                        <div className="modal-header">
                            <h2>{isEditing ? 'Edit Lesson' : 'Add New Lesson'}</h2>
                            <button onClick={() => setShowLessonModal(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleLessonSubmit}>
                            <div className="form-group">
                                <label>Lesson Title</label>
                                <input
                                    type="text"
                                    value={currentLesson.title}
                                    onChange={(e) => setCurrentLesson({ ...currentLesson, title: e.target.value })}
                                    required
                                    className="search-input"
                                />
                            </div>
                            <div className="form-group">
                                <label>Lesson Type</label>
                                <select
                                    value={currentLesson.type}
                                    onChange={(e) => setCurrentLesson({ ...currentLesson, type: e.target.value })}
                                    className="search-input"
                                >
                                    <option value="video">Video</option>
                                    <option value="text">Just Text</option>
                                </select>
                            </div>
                            {currentLesson.type === 'video' && (
                                <div className="form-group">
                                    <label>Video URL (YouTube/Vimeo)</label>
                                    <input
                                        type="text"
                                        value={currentLesson.videoUrl}
                                        onChange={(e) => setCurrentLesson({ ...currentLesson, videoUrl: e.target.value })}
                                        className="search-input"
                                    />
                                </div>
                            )}
                            <div className="form-group">
                                <label>Lesson Content (Text/Instructions)</label>
                                <textarea
                                    value={currentLesson.content}
                                    onChange={(e) => setCurrentLesson({ ...currentLesson, content: e.target.value })}
                                    required
                                    className="search-input"
                                    style={{ minHeight: '120px' }}
                                />
                            </div>
                            <div className="modal-footer">
                                <Button variant="outline" type="button" onClick={() => setShowLessonModal(false)}>Cancel</Button>
                                <Button variant="primary" type="submit">Save Lesson</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style jsx="true">{`
                .unit-container {
                    border: 1px solid var(--border-color);
                    border-radius: 12px;
                    overflow: hidden;
                    background: var(--bg-card);
                }
                .unit-header-admin {
                    padding: 1rem 1.5rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    background: var(--bg-body);
                    border-bottom: 1px solid var(--border-color);
                }
                .unit-info-left {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    cursor: pointer;
                    flex: 1;
                }
                .unit-number {
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    color: var(--text-muted);
                    background: var(--border-color);
                    padding: 2px 8px;
                    border-radius: 4px;
                }
                .unit-title-text {
                    font-size: 1.1rem;
                    font-weight: 700;
                    margin: 0;
                }
                .unit-actions {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                .lessons-container {
                    padding: 0.5rem;
                    background: var(--bg-card);
                }
                .lesson-item-admin {
                    margin: 0.25rem;
                    padding: 0.75rem 1rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border: 1px dashed var(--border-color);
                    border-radius: 8px;
                    transition: all 0.2s;
                }
                .lesson-item-admin:hover {
                    background: var(--bg-body);
                    border-style: solid;
                }
                .lesson-info-left {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    font-size: 0.95rem;
                }
                .icon-btn, .icon-btn-sm {
                    background: transparent;
                    border: none;
                    color: var(--text-muted);
                    cursor: pointer;
                    padding: 4px;
                    border-radius: 4px;
                }
                .icon-btn:hover, .icon-btn-sm:hover {
                    color: var(--primary);
                    background: var(--bg-body);
                }
                .empty-state-sm {
                    padding: 1rem;
                    text-align: center;
                    color: var(--text-muted);
                    font-size: 0.875rem;
                }
            `}</style>
        </div>
    );
};

export default CourseContentManager;
