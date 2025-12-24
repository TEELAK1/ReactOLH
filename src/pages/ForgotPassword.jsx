import React, { useState } from 'react';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/common/Button';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const { data } = await axios.post('/api/v1/auth/forgotpassword', { email });
            if (data.success) {
                setSent(true);
                // For development, we might show the OTP in an alert if returned
                if (data.otp) {
                    alert('Dev Mode: Your OTP is ' + data.otp);
                }
                // Automatically redirect to reset page after a few seconds or let them click
                setTimeout(() => {
                    navigate('/reset-password');
                }, 3000);
            }
        } catch (error) {
            alert(error.response?.data?.error || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <Link to="/login" className="back-link">
                        <ArrowLeft size={18} />
                        Back to Login
                    </Link>
                    <div className="auth-icon-circle">
                        <Mail size={32} color="var(--primary)" />
                    </div>
                    <h1>Forgot Password?</h1>
                    <p>Enter your email to receive a 6-digit OTP to reset your password.</p>
                </div>

                {!sent ? (
                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} className="input-icon" />
                                <input
                                    type="email"
                                    id="email"
                                    placeholder="name@example.com"
                                    className="auth-input"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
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
                            <Send size={18} />
                            {loading ? 'Sending OTP...' : 'Send OTP'}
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
                            <Send size={32} />
                        </div>
                        <h3>OTP Sent!</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                            We've sent a 6-digit code to <strong>{email}</strong>.
                        </p>
                        <Link to="/reset-password" style={{ color: 'var(--primary)', fontWeight: '600' }}>
                            Continue to Reset Password &rarr;
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPassword;
