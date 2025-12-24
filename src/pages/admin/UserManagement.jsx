import React, { useState, useEffect } from 'react';
import { Users, Search, Shield, Calendar, Trash2, Edit2, X, Save, UserPlus, Mail, Lock } from 'lucide-react';
import axios from 'axios';
import Button from '../../components/common/Button';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentUser, setCurrentUser] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student'
    });

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get('/api/v1/users');
            if (data.success) {
                setUsers(data.data);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
            alert('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        setCurrentUser({ ...currentUser, [e.target.name]: e.target.value });
    };

    const handleAddClick = () => {
        setIsEditing(false);
        setCurrentUser({ name: '', email: '', password: '', role: 'student' });
        setShowModal(true);
    };

    const handleEditClick = (user) => {
        setIsEditing(true);
        setCurrentUser({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            password: '' // Keep empty for security, only update if provided
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!currentUser.name || !currentUser.email || (!isEditing && !currentUser.password)) {
            alert('Please fill in all required fields');
            return;
        }

        console.log('Submitting user:', currentUser);
        try {
            if (isEditing) {
                const updateData = { ...currentUser };
                if (!updateData.password) delete updateData.password;

                const { data } = await axios.put(`/api/v1/users/${currentUser._id}`, updateData);
                if (data.success) {
                    alert('User updated successfully!');
                }
            } else {
                // Ensure no _id is present when creating
                const createData = { ...currentUser };
                delete createData._id;

                console.log('Attempting to create user with data:', createData);
                const { data } = await axios.post('/api/v1/users', createData);
                if (data.success) {
                    alert('User created successfully!');
                }
            }
            setShowModal(false);
            fetchUsers();
        } catch (error) {
            console.error('Submit error:', error.response?.data || error);
            const errorMsg = error.response?.data?.error || 'Operation failed';
            alert(`Error: ${errorMsg}`);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;

        try {
            const { data } = await axios.delete(`/api/v1/users/${id}`);
            if (data.success) {
                alert('User deleted!');
                fetchUsers();
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Delete failed');
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-container">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>User Management</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Manage platform users and their roles</p>
                    </div>
                </div>

                <div className="section-card">
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div className="search-wrapper" style={{ flex: 1, minWidth: '300px' }}>
                            <Search size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search by name or email..."
                                className="search-input"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ width: '100%', paddingLeft: '2.5rem' }}
                            />
                        </div>
                        <Button variant="primary" onClick={handleAddClick}>
                            <UserPlus size={18} />
                            Add New User
                        </Button>
                    </div>

                    <div className="table-responsive" style={{ overflowX: 'auto' }}>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Role</th>
                                    <th>Joined Date</th>
                                    <th>Status</th>
                                    <th style={{ textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem' }}>
                                        <div className="loading-spinner"></div>
                                        <p>Fetching users...</p>
                                    </td></tr>
                                ) : filteredUsers.length > 0 ? (
                                    filteredUsers.map(user => (
                                        <tr key={user._id}>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                    <div className="user-avatar-small" style={{
                                                        width: '36px',
                                                        height: '36px',
                                                        borderRadius: '50%',
                                                        background: 'var(--primary-light)',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'var(--primary)',
                                                        fontWeight: 'bold'
                                                    }}>
                                                        {user.name?.charAt(0) || '?'}
                                                    </div>
                                                    <div>
                                                        <div style={{ fontWeight: '600' }}>{user.name}</div>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`role-badge ${user.role}`}>
                                                    {user.role === 'admin' && <Shield size={12} style={{ marginRight: '4px' }} />}
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                                    <Calendar size={14} />
                                                    {new Date(user.createdAt).toLocaleDateString()}
                                                </div>
                                            </td>
                                            <td>
                                                <span className="status-pill active">Active</span>
                                            </td>
                                            <td style={{ textAlign: 'right' }}>
                                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                    <button
                                                        className="btn-icon"
                                                        title="Edit User"
                                                        onClick={() => handleEditClick(user)}
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        className="btn-icon text-danger"
                                                        title="Delete User"
                                                        onClick={() => handleDelete(user._id)}
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                        No users found matching your search.
                                    </td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* User Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>{isEditing ? 'Edit User' : 'Add New User'}</h2>
                            <button className="close-btn" onClick={() => setShowModal(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="modal-body">
                            <div className="form-group">
                                <label>Full Name</label>
                                <div className="input-with-icon">
                                    <Users size={18} />
                                    <input
                                        type="text"
                                        name="name"
                                        value={currentUser.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <div className="input-with-icon">
                                    <Mail size={18} />
                                    <input
                                        type="email"
                                        name="email"
                                        value={currentUser.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Password {isEditing && '(Leave blank to keep current)'}</label>
                                <div className="input-with-icon">
                                    <Lock size={18} />
                                    <input
                                        type="password"
                                        name="password"
                                        value={currentUser.password}
                                        onChange={handleChange}
                                        required={!isEditing}
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <div className="input-with-icon">
                                    <Shield size={18} />
                                    <select name="role" value={currentUser.role} onChange={handleChange}>
                                        <option value="student">Student</option>
                                        <option value="instructor">Instructor</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <Button variant="outline" type="button" onClick={() => setShowModal(false)}>Cancel</Button>
                                <Button variant="primary" type="submit">
                                    <Save size={18} />
                                    {isEditing ? 'Save Changes' : 'Create User'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style jsx="true">{`
                .data-table { width: 100%; border-collapse: collapse; }
                .data-table th { text-align: left; padding: 1.25rem 1rem; border-bottom: 2px solid var(--border-color); color: var(--text-muted); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 700; }
                .data-table td { padding: 1.25rem 1rem; border-bottom: 1px solid var(--border-color); vertical-align: middle; }
                
                .role-badge { display: inline-flex; align-items: center; padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; text-transform: capitalize; }
                .role-badge.admin { background: #fee2e2; color: #ef4444; }
                .role-badge.instructor { background: #e0e7ff; color: #4338ca; }
                .role-badge.student { background: #dcfce7; color: #15803d; }
                
                .status-pill { padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.7rem; font-weight: 800; text-transform: uppercase; }
                .status-pill.active { background: #dcfce7; color: #15803d; }
                
                .btn-icon { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.5rem; border-radius: 8px; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
                .btn-icon:hover { background: var(--bg-body); color: var(--primary); }
                .btn-icon.text-danger:hover { background: #fee2e2; color: #ef4444; }

                /* Modal Styles */
                .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.6); backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 1rem; }
                .modal-content { background: var(--bg-card); border-radius: 16px; width: 100%; max-width: 500px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04); overflow: hidden; border: 1px solid var(--border-color); }
                .modal-header { padding: 1.5rem; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between; }
                .modal-header h2 { font-size: 1.25rem; margin: 0; }
                .close-btn { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; border-radius: 50%; display: flex; align-items: center; transition: all 0.2s; }
                .close-btn:hover { background: var(--bg-body); color: var(--text-main); }
                .modal-body { padding: 1.5rem; display: grid; gap: 1.25rem; }
                .input-with-icon { position: relative; }
                .input-with-icon svg { position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
                .input-with-icon input, .input-with-icon select { width: 100%; padding: 0.75rem 1rem 0.75rem 2.75rem; border: 1px solid var(--border-color); border-radius: 8px; background: var(--bg-body); color: var(--text-main); font-size: 1rem; transition: border 0.2s; }
                .input-with-icon input:focus, .input-with-icon select:focus { outline: none; border-color: var(--primary); }
                .modal-footer { padding: 1.5rem; border-top: 1px solid var(--border-color); display: flex; justify-content: flex-end; gap: 1rem; }
            `}</style>
        </div>
    );
};

export default UserManagement;
