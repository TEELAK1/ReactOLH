import React, { useState, useEffect } from 'react';
import { Rocket, BookOpen, Users, Award } from 'lucide-react';
import axios from 'axios';
import Button from '../components/common/Button';
import CourseCard from '../components/courses/CourseCard';

const Home = () => {
    const [featuredCourses, setFeaturedCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const { data } = await axios.get('/api/v1/courses');
                if (data.success) {
                    setFeaturedCourses(data.data.slice(0, 3));
                }
            } catch (err) {
                console.error('Error fetching featured courses:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, []);
    return (
        <div className="home-page">

            {/* 1. Hero Section */}
            <section className="hero-section">
                <div className="hero-bg-glow" /> {/* Visual Effect */}

                <div className="container hero-content">
                    <div className="hero-badge">
                        🚀 Launching Version 2.0
                    </div>

                    <h1 className="hero-title">
                        Master React with <br /> Real-World Projects
                    </h1>

                    <p className="hero-subtitle">
                        Forget boring tutorials. Build professional applications, understand architecture,
                        and learn the "why" behind every line of code.
                    </p>

                    <div className="hero-actions">
                        <Button to="/courses" variant="primary" size="lg" icon={Rocket}>
                            Start Learning
                        </Button>
                        <Button to="/about" variant="outline" size="lg" icon={BookOpen}>
                            View Roadmap
                        </Button>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <h3>10k+</h3>
                            <p>Students</p>
                        </div>
                        <div className="stat-item">
                            <h3>50+</h3>
                            <p>Pro Courses</p>
                        </div>
                        <div className="stat-item">
                            <h3>100+</h3>
                            <p>Hours of Video</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Featured Section */}
            <div className="container" style={{ paddingBottom: '4rem' }}>

                {/* Added: Featured Courses Section */}
                <div style={{ margin: '4rem 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                        <div>
                            <h2 style={{ fontSize: '2rem' }}>Featured Courses</h2>
                            <p style={{ color: 'var(--text-muted)' }}>Hand-picked by our experts to start your journey.</p>
                        </div>
                        <Button to="/courses" variant="outline">View All Courses</Button>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        {loading ? (
                            <p>Loading featured courses...</p>
                        ) : featuredCourses.length > 0 ? (
                            featuredCourses.map(course => (
                                <CourseCard key={course._id} course={course} />
                            ))
                        ) : (
                            <p>No featured courses available.</p>
                        )}
                    </div>
                </div>


                <h2 style={{ textAlign: 'center', marginBottom: '2rem', marginTop: '6rem' }}>Why learn with us?</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {/* Simple Cards for Features */}
                    <FeatureCard
                        icon={<Users size={32} color="var(--secondary)" />}
                        title="Community Driven"
                        desc="Join a discord server of like-minded developers helping each other."
                    />
                    <FeatureCard
                        icon={<Award size={32} color="var(--primary)" />}
                        title="Certificates"
                        desc="Earn verifiable certificates for every major track you complete."
                    />
                    <FeatureCard
                        icon={<Rocket size={32} color="#10b981" />}
                        title="Project Based"
                        desc="Don't just watch. Type. Build. Deploy. That is the only way to learn."
                    />
                </div>
            </div>

        </div>
    );
};

// A mini-component used only inside Home (Local Component)
const FeatureCard = ({ icon, title, desc }) => (
    <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
        <div style={{ marginBottom: '1rem', display: 'inline-block', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '50%' }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)' }}>{desc}</p>
    </div>
);

export default Home;
