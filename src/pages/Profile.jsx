import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, Camera, Save, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import Button from '../components/common/Button';

const Profile = () => {
    const { user, login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const { data } = await axios.put('/api/v1/auth/updatedetails', formData);
            if (data.success) {
                alert('Profile updated successfully!');
                // Update local auth context if possible, or just let user know
                // In a real app we might refetch 'me'
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            alert(error.response?.data?.error || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-container">
            <div className="container" style={{ maxWidth: '800px' }}>
                <div className="dashboard-header">
                    <div>
                        <h1>Account Settings</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage your profile and security preferences</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                    <div className="profile-sidebar">
                        <div className="section-card" style={{ textAlign: 'center' }}>
                            <div className="avatar-large" style={{
                                width: '120px',
                                height: '120px',
                                margin: '0 auto 1.5rem',
                                background: 'var(--primary-light)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary)',
                                fontSize: '3rem',
                                fontWeight: '700',
                                position: 'relative'
                            }}>
                                {user?.name?.charAt(0)}
                                <button className="avatar-edit-btn">
                                    <Camera size={16} />
                                </button>
                            </div>
                            <h3>{user?.name}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{user?.role.charAt(0).toUpperCase() + user?.role.slice(1)}</p>

                            <div className="profile-nav">
                                <button className="profile-nav-item active">
                                    <User size={18} />
                                    General
                                </button>
                                <button className="profile-nav-item">
                                    <Lock size={18} />
                                    Security
                                </button>
                                <button className="profile-nav-item">
                                    <Shield size={18} />
                                    Privacy
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="profile-main">
                        <form className="section-card" onSubmit={handleSubmit}>
                            <h2 style={{ marginBottom: '1.5rem' }}>General Information</h2>
                            <div style={{ display: 'grid', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="search-input"
                                        style={{ width: '100%', paddingLeft: '1rem' }}
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="search-input"
                                        style={{ width: '100%', paddingLeft: '1rem' }}
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div style={{ marginTop: '1rem' }}>
                                    <Button variant="primary" type="submit" disabled={loading}>
                                        <Save size={18} />
                                        {loading ? 'Saving...' : 'Save Changes'}
                                    </Button>
                                </div>
                            </div>
                        </form>

                        <div className="section-card" style={{ marginTop: '1.5rem' }}>
                            <h2 style={{ marginBottom: '1.5rem' }}>Change Password</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                                For your security, please don't share your password with others.
                            </p>
                            <Button variant="outline">
                                Update Password
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx="true">{`
                .avatar-edit-btn {
                    position: absolute;
                    bottom: 5px;
                    right: 5px;
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: var(--primary);
                    color: white;
                    border: 3px solid var(--bg-card);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                }
                .profile-nav {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                .profile-nav-item {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 0.75rem 1rem;
                    background: none;
                    border: none;
                    color: var(--text-muted);
                    font-weight: 500;
                    border-radius: 8px;
                    cursor: pointer;
                    text-align: left;
                    transition: all 0.2s;
                }
                .profile-nav-item:hover {
                    background: var(--bg-body);
                    color: var(--text-main);
                }
                .profile-nav-item.active {
                    background: var(--primary-light);
                    color: var(--primary);
                }
            `}</style>
        </div>
    );
};

export default Profile;
