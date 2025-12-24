import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, AlertCircle } from 'lucide-react';
import Button from '../components/common/Button';

/**
 * Login Page
 * 
 * Demonstrates:
 * 1. Form Handling
 * 2. Using the useAuth() hook
 * 3. Handling Errors/Loading states
 */
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useAuth(); // <--- Tuning into the global context
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            // Connect to our "Mock API" from Context
            const user = await login(email, password);

            // Redirect based on role
            if (user.role === 'admin') navigate('/admin/dashboard');
            else if (user.role === 'instructor') navigate('/instructor/dashboard');
            else navigate('/student/dashboard');

        } catch (err) {
            setError("Invalid email or password. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="login-page">
            <div className="form-container">

                <div className="form-header">
                    <h1>Welcome Back</h1>
                    <p>Login to continue your learning journey.</p>
                </div>

                {error && (
                    <div className="error-box">
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <Button
                        variant="primary"
                        className="w-full"
                        disabled={isSubmitting}
                        style={{ justifyContent: 'center', marginTop: '1rem' }}
                    >
                        {isSubmitting ? 'Logging in...' : 'Login'}
                    </Button>


                </form>
            </div>
        </div>
    );
};

export default Login;
