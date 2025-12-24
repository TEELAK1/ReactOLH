import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X, Image as ImageIcon, Plus, Trash2 } from 'lucide-react';
import axios from 'axios';
import Button from '../../components/common/Button';

const CreateCourse = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Web Development',
        price: '',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
        status: 'draft',
        totalLessons: 0
    });

    const categories = ['Web Development', 'Mobile Development', 'Data Science', 'Design', 'Marketing', 'Business'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const { data } = await axios.post('/api/v1/courses', formData);
            if (data.success) {
                alert('Course created successfully!');
                navigate('/instructor/dashboard');
            }
        } catch (error) {
            console.error('Error creating course:', error);
            alert(error.response?.data?.error || 'Failed to create course');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-container">
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="dashboard-header">
                    <div>
                        <h1>Create New Course</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Fill in the details to start your new course</p>
                    </div>
                    <Button variant="outline" onClick={() => navigate('/instructor/dashboard')}>
                        <X size={18} />
                        Cancel
                    </Button>
                </div>

                <form className="section-card" onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label htmlFor="title">Course Title</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g., Advanced React Patterns"
                                required
                                className="search-input"
                                style={{ width: '100%', paddingLeft: '1rem' }}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Course Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe what students will learn..."
                                required
                                className="search-input"
                                style={{ width: '100%', paddingLeft: '1rem', minHeight: '150px', paddingTop: '0.75rem' }}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label htmlFor="category">Category</label>
                                <select
                                    id="category"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="search-input"
                                    style={{ width: '100%', paddingLeft: '1rem' }}
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="price">Price ($)</label>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="e.g., 49.99"
                                    step="0.01"
                                    required
                                    className="search-input"
                                    style={{ width: '100%', paddingLeft: '1rem' }}
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="image">Course Thumbnail URL</label>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input
                                    type="text"
                                    id="image"
                                    name="image"
                                    value={formData.image}
                                    onChange={handleChange}
                                    placeholder="https://images.unsplash.com/..."
                                    className="search-input"
                                    style={{ width: '100%', paddingLeft: '1rem' }}
                                />
                                <div style={{
                                    width: '60px',
                                    height: '42px',
                                    borderRadius: '8px',
                                    overflow: 'hidden',
                                    flexShrink: 0,
                                    border: '1px solid var(--border-color)'
                                }}>
                                    <img src={formData.image} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label htmlFor="totalLessons">Total Lessons</label>
                                <input
                                    type="number"
                                    id="totalLessons"
                                    name="totalLessons"
                                    value={formData.totalLessons}
                                    onChange={handleChange}
                                    required
                                    className="search-input"
                                    style={{ width: '100%', paddingLeft: '1rem' }}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="status">Status</label>
                                <select
                                    id="status"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="search-input"
                                    style={{ width: '100%', paddingLeft: '1rem' }}
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                            <Button
                                variant="primary"
                                size="lg"
                                type="submit"
                                style={{ flex: 1, justifyContent: 'center' }}
                                disabled={loading}
                            >
                                <Save size={18} />
                                {loading ? 'Creating...' : 'Create Course'}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateCourse;
