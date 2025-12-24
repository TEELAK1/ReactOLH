import React, { useState } from 'react';
import { Lock, ShieldCheck, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/common/Button';

const ResetPassword = () => {
    const [formData, setFormData] = useState({
        otp: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        if (formData.otp.length !== 6) {
            alert('Please enter a valid 6-digit OTP');
            return;
        }

        try {
            setLoading(true);
            const { data } = await axios.put(`/api/v1/auth/resetpassword/${formData.otp}`, {
                password: formData.password
            });

            if (data.success) {
                setSuccess(true);
                setTimeout(() => {
                    navigate('/login');
                }, 3000);
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Failed to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <Link to="/forgot-password" className="back-link">
                        <ArrowLeft size={18} />
                        Back
                    </Link>
                    <div className="auth-icon-circle">
                        <ShieldCheck size={32} color="var(--primary)" />
                    </div>
                    <h1>Reset Password</h1>
                    <p>Enter the 6-digit OTP and your new password.</p>
                </div>

                {!success ? (
                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="otp">6-Digit OTP</label>
                            <input
                                type="text"
                                id="otp"
                                name="otp"
                                placeholder="123456"
                                className="auth-input"
                                style={{ textAlign: 'center', letterSpacing: '0.5em', fontSize: '1.2rem' }}
                                maxLength="6"
                                value={formData.otp}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">New Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} className="input-icon" />
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="••••••••"
                                    className="auth-input"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} className="input-icon" />
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    placeholder="••••••••"
                                    className="auth-input"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <Button
                            variant="primary"
                            size="lg"
                            type="submit"
                            className="w-full"
                            style={{ justifyContent: 'center' }}
                            disabled={loading}
                        >
                            {loading ? 'Resetting Password...' : 'Reset Password'}
                        </Button>
                    </form>
                ) : (
                    <div className="sent-success" style={{ textAlign: 'center', padding: '2rem 0' }}>
                        <div className="success-icon" style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            background: '#dcfce7',
                            color: '#15803d',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1.5rem'
                        }}>
                            <CheckCircle size={32} />
                        </div>
                        <h3>Password Reset Successful!</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                            Your password has been changed. You are being redirected to login.
                        </p>
                        <Link to="/login" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            Go to Login
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResetPassword;
