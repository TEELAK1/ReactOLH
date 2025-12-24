import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import CourseCard from '../components/courses/CourseCard';
import axios from 'axios';

/**
 * Courses Page
 * 
 * Features:
 * 1. Search Bar: Filter by title.
 * 2. Categories: Filter by category (Dev, Design, etc).
 * 3. Grid Display: Show filtered results.
 */
const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Categories
    const categories = ["All", "Web Development", "Mobile Development", "Data Science", "Design", "Marketing", "Business"];

    // Fetch courses from API
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setLoading(true);
                const { data } = await axios.get('/api/v1/courses');
                if (data.success) {
                    setCourses(data.data);
                }
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    // Filter logic
    const filteredCourses = courses.filter(course => {
        const categoryMatch = selectedCategory === "All" || course.category === selectedCategory;
        const searchMatch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.description.toLowerCase().includes(searchQuery.toLowerCase());
        return categoryMatch && searchMatch;
    });

    return (
        <div className="courses-page">
            {/* Header Section */}
            <div className="courses-header">
                <div className="container">
                    <h1 className="page-title">Explore Courses</h1>
                    <p className="page-subtitle">Find the perfect course to upgrade your skills.</p>
                </div>
            </div>

            <div className="container courses-layout">
                {/* Sidebar / Topbar for Filters */}
                <div className="filters-bar">
                    {/* Search Input */}
                    <div className="search-wrapper">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            className="search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Category Pills */}
                    <div className="category-pills">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results Area */}
                <div className="courses-grid">
                    {loading ? (
                        <div className="empty-state">
                            <h3>Loading courses...</h3>
                        </div>
                    ) : filteredCourses.length > 0 ? (
                        filteredCourses.map(course => (
                            <CourseCard key={course._id} course={course} />
                        ))
                    ) : (
                        <div className="empty-state">
                            <div className="empty-icon"><Search size={48} /></div>
                            <h3>No courses found</h3>
                            <p>Try adjusting your search or filters.</p>
                            <button
                                className="btn-link"
                                onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Courses;
