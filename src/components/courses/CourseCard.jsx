import React from 'react';
import { Star, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * CourseCard Component
 * 
 * Displays a summary of a course.
 * Props:
 * - course: Object containing course details (title, image, price, etc.)
 */
const CourseCard = ({ course }) => {
    // Handle instructor name (could be object or string)
    const instructorName = typeof course.instructor === 'object'
        ? course.instructor?.name
        : course.instructor;

    return (
        <Link to={`/courses/${course._id}`} className="course-card-link">
            <div className="course-card">
                {/* Course Image */}
                <div className="course-image-wrapper">
                    <img
                        src={course.image}
                        alt={course.title}
                        className="course-image"
                    />
                    <div className="course-category">{course.category}</div>
                </div>

                {/* Content */}
                <div className="course-content">
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-instructor">by {instructorName || 'Unknown'}</p>

                    <div className="course-meta">
                        <span className="rating">
                            <Star size={14} fill="var(--secondary)" color="var(--secondary)" />
                            {course.rating}
                        </span>
                        <span className="students">
                            <Users size={14} />
                            {course.students.toLocaleString()}
                        </span>
                    </div>

                    <div className="course-footer">
                        <span className="course-price">${course.price}</span>
                        <span className="course-detail-link">View Details &rarr;</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CourseCard;
