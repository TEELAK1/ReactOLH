import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PlayCircle, CheckCircle, FileText, ChevronLeft, Menu } from 'lucide-react';
import { courses } from '../data/courses';

/**
 * Course Player (Focus Mode)
 * 
 * This is where the actual learning happens.
 */
const StudentLearn = () => {
    const { id } = useParams();
    const course = courses.find(c => c.id === parseInt(id));

    // Mock Syllabus Logic
    const modules = [
        {
            title: "Introduction", lessons: [
                { id: 101, title: "Welcome to the course", type: "video", duration: "5:00" },
                { id: 102, title: "Environment Setup", type: "article", duration: "10:00" }
            ]
        },
        {
            title: "Core Concepts", lessons: [
                { id: 103, title: "Understanding Components", type: "video", duration: "15:30" },
                { id: 104, title: "State vs Props", type: "video", duration: "20:00" },
                { id: 105, title: "Unit Quiz", type: "quiz", duration: "15:00" }
            ]
        }
    ];

    const [activeLesson, setActiveLesson] = useState(modules[0].lessons[0]);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    if (!course) return <div>Course not found</div>;

    return (
        <div className="learn-interface">
            {/* Top Bar for Focus Mode */}
            <header className="learn-header">
                <div className="flex-center">
                    <Link to="/student/dashboard" className="back-btn">
                        <ChevronLeft size={20} />
                        <span>Back to Dashboard</span>
                    </Link>
                    <h3 className="header-title">{course.title}</h3>
                </div>
                <div className="progress-indicator">
                    <span>12% Completed</span>
                </div>
            </header>

            <div className="learn-layout">
                {/* Main Content Area */}
                <main className="learn-main">
                    <div className="video-container">
                        {activeLesson.type === 'video' ? (
                            <div className="mock-video-player">
                                <PlayCircle size={64} opacity={0.5} />
                                <p>Video Player Placeholder</p>
                            </div>
                        ) : (
                            <div className="mock-content-viewer">
                                <FileText size={48} />
                                <h2>{activeLesson.title}</h2>
                                <p>This is a text-based lesson or quiz.</p>
                            </div>
                        )}
                    </div>

                    <div className="lesson-details">
                        <h1>{activeLesson.title}</h1>
                        <p>This is where the lesson description, resources, and discussion would go.</p>
                    </div>
                </main>

                {/* Sidebar Navigation */}
                <aside className={`learn-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                    <div className="sidebar-header">
                        <h3>Course Content</h3>
                    </div>
                    <div className="modules-list">
                        {modules.map((mod, i) => (
                            <div key={i} className="module-group">
                                <div className="module-title">{mod.title}</div>
                                {mod.lessons.map(lesson => (
                                    <div
                                        key={lesson.id}
                                        className={`lesson-item ${activeLesson.id === lesson.id ? 'active' : ''}`}
                                        onClick={() => setActiveLesson(lesson)}
                                    >
                                        <div className="lesson-icon">
                                            {lesson.type === 'video' ? <PlayCircle size={16} /> : <FileText size={16} />}
                                        </div>
                                        <span className="lesson-title">{lesson.title}</span>
                                        <span className="lesson-duration">{lesson.duration}</span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default StudentLearn;
