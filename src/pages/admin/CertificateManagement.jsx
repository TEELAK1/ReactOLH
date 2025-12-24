import React, { useState, useEffect } from 'react';
import { Award, CheckCircle, Search, Filter, Loader2, Download, Printer, User, BookOpen, Clock } from 'lucide-react';
import axios from 'axios';
import Button from '../../components/common/Button';

const CertificateManagement = () => {
    const [eligibleEnrollments, setEligibleEnrollments] = useState([]);
    const [issuedCertificates, setIssuedCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [activeTab, setActiveTab] = useState('eligible'); // 'eligible' or 'issued'
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [eligibleRes, issuedRes] = await Promise.all([
                axios.get('/api/v1/certificates/eligible'),
                axios.get('/api/v1/certificates')
            ]);

            if (eligibleRes.data.success) {
                setEligibleEnrollments(eligibleRes.data.data);
            }
            if (issuedRes.data.success) {
                setIssuedCertificates(issuedRes.data.data);
            }
        } catch (error) {
            console.error('Error fetching certificate data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleIssueCertificate = async (enrollmentId) => {
        try {
            setActionLoading(enrollmentId);
            const { data } = await axios.post('/api/v1/certificates', { enrollmentId });

            if (data.success) {
                alert('Certificate issued successfully!');
                fetchData(); // Refresh both lists
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to issue certificate');
        } finally {
            setActionLoading(null);
        }
    };

    const filteredEligible = eligibleEnrollments.filter(e =>
        e.student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredIssued = issuedCertificates.filter(c =>
        c.student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.certificateId.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="admin-page">
            <div className="container">
                <div className="admin-header" style={{ marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.875rem', fontWeight: '800', marginBottom: '0.5rem' }}>Certificate Management</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Issue and manage course completion certificates</p>
                    </div>
                </div>

                <div className="dashboard-card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div className="tab-buttons" style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                className={`tab-btn ${activeTab === 'eligible' ? 'active' : ''}`}
                                onClick={() => setActiveTab('eligible')}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    border: 'none',
                                    background: activeTab === 'eligible' ? 'var(--primary)' : 'transparent',
                                    color: activeTab === 'eligible' ? 'white' : 'var(--text-muted)',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                Eligible Students ({eligibleEnrollments.length})
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'issued' ? 'active' : ''}`}
                                onClick={() => setActiveTab('issued')}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    border: 'none',
                                    background: activeTab === 'issued' ? 'var(--primary)' : 'transparent',
                                    color: activeTab === 'issued' ? 'white' : 'var(--text-muted)',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                Issued Certificates ({issuedCertificates.length})
                            </button>
                        </div>

                        <div className="search-box" style={{ position: 'relative', width: '300px' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                            <input
                                type="text"
                                placeholder="Search by student, course..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                                    borderRadius: '10px',
                                    border: '1px solid var(--border-color)',
                                    background: 'var(--bg-card)'
                                }}
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '5rem' }}>
                            <Loader2 className="animate-spin" size={32} style={{ color: 'var(--primary)', margin: '0 auto' }} />
                            <p style={{ marginTop: '1rem' }}>Loading data...</p>
                        </div>
                    ) : activeTab === 'eligible' ? (
                        <div className="table-responsive">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Student</th>
                                        <th>Course</th>
                                        <th>Status</th>
                                        <th>Enrolled Date</th>
                                        <th style={{ textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredEligible.length > 0 ? (
                                        filteredEligible.map(enrollment => (
                                            <tr key={enrollment._id}>
                                                <td>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                        <div className="avatar-small">{enrollment.student.name.charAt(0)}</div>
                                                        <div>
                                                            <div style={{ fontWeight: '600' }}>{enrollment.student.name}</div>
                                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{enrollment.student.email}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div style={{ fontWeight: '500' }}>{enrollment.course.title}</div>
                                                </td>
                                                <td>
                                                    <span className="status-badge" style={{ background: '#10b98120', color: '#10b981', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                                        Completed
                                                    </span>
                                                </td>
                                                <td>{new Date(enrollment.enrolledAt).toLocaleDateString()}</td>
                                                <td style={{ textAlign: 'right' }}>
                                                    <Button
                                                        size="sm"
                                                        onClick={() => handleIssueCertificate(enrollment._id)}
                                                        disabled={actionLoading === enrollment._id}
                                                    >
                                                        {actionLoading === enrollment._id ? 'Issuing...' : 'Issue Certificate'}
                                                        <Award size={14} style={{ marginLeft: '4px' }} />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                                No eligible students found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>Certificate ID</th>
                                        <th>Student</th>
                                        <th>Course</th>
                                        <th>Issued Date</th>
                                        <th style={{ textAlign: 'right' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredIssued.length > 0 ? (
                                        filteredIssued.map(cert => (
                                            <tr key={cert._id}>
                                                <td>
                                                    <code style={{ background: 'var(--bg-body)', padding: '2px 6px', borderRadius: '4px' }}>{cert.certificateId}</code>
                                                </td>
                                                <td>{cert.student.name}</td>
                                                <td>{cert.course.title}</td>
                                                <td>{new Date(cert.issuedAt).toLocaleDateString()}</td>
                                                <td style={{ textAlign: 'right' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                                        <button className="btn-icon" title="View Certificate">
                                                            <Printer size={16} />
                                                        </button>
                                                        <button className="btn-icon" title="Download PDF">
                                                            <Download size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                                No issued certificates found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            <style jsx="true">{`
                .avatar-small {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: var(--primary-light);
                    color: var(--primary);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    font-size: 0.8rem;
                }
                .data-table {
                    width: 100%;
                    border-collapse: collapse;
                }
                .data-table th {
                    text-align: left;
                    padding: 1rem;
                    border-bottom: 2px solid var(--border-color);
                    color: var(--text-muted);
                    font-size: 0.8rem;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }
                .data-table td {
                    padding: 1rem;
                    border-bottom: 1px solid var(--border-color);
                    vertical-align: middle;
                }
                .btn-icon {
                    background: transparent;
                    border: 1px solid var(--border-color);
                    border-radius: 6px;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    color: var(--text-muted);
                    transition: all 0.2s;
                }
                .btn-icon:hover {
                    color: var(--primary);
                    border-color: var(--primary);
                }
            `}</style>
        </div>
    );
};

export default CertificateManagement;
