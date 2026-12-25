import { useState } from 'react';
import api from '../services/api';
import './Auth.css';

function AuthPage({ onAuthenticated }) {
    const [isRegister, setIsRegister] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [loginForm, setLoginForm] = useState({
        email: '',
        password: ''
    });

    const [registerForm, setRegisterForm] = useState({
        name: '',
        email: '',
        password: ''
    });

    function handleLoginChange(e) {
        const { name, value } = e.target;

        setLoginForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleRegisterChange(e) {
        const { name, value } = e.target;

        setRegisterForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function switchCard(register) {
        setError('');
        setIsRegister(register);
    }

    async function handleLogin(e) {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', {
                ...loginForm,
                email: loginForm.email.trim().toLowerCase()
            });

            onAuthenticated(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to log in. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    }

    async function handleRegister(e) {
        e.preventDefault();
        setError('');

        if (registerForm.password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        setLoading(true);

        try {
            const response = await api.post('/auth/register', {
                ...registerForm,
                name: registerForm.name.trim(),
                email: registerForm.email.trim().toLowerCase()
            });

            onAuthenticated(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to create your account.'
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-intro">
                <div className="auth-brand-group">
                    <div className="auth-brand">
                        <span className="auth-brand-icon">T</span>
                        <span>TaskFlow</span>
                    </div>

                    <span className="auth-eyebrow">
                        PLAN. PRIORITIZE. COMPLETE.
                    </span>

                    <div className="auth-intro-content">
                        <h1>
                            Make room for
                            <br />
                            meaningful work.
                        </h1>

                        <p>
                            Organize your work, manage your priorities,
                            and keep track of everything that matters.
                        </p>

                        <div className="auth-feature">
                            <span>✓</span> Your tasks, organized in one place
                        </div>

                        <div className="auth-feature">
                            <span>✓</span> Stay focused on what matters
                        </div>
                    </div>
                </div>

                <p className="auth-footer-note">
                    TaskFlow · Stay organized. Get things done.
                </p>
            </section>

            <section className="auth-form-section">
                <div className={`auth-flip-card ${isRegister ? 'is-flipped' : ''}`}>
                    <div className="auth-flip-inner">

                        {/* LOGIN SIDE */}

                        <section className="auth-card-face auth-front">
                            <div className="auth-card-heading">
                                <span className="auth-small-label">
                                    WELCOME BACK
                                </span>

                                <h2>Login to your account</h2>

                                <p>Enter your details to continue.</p>
                            </div>

                            <form className="auth-form" onSubmit={handleLogin}>
                                <div className="auth-field">
                                    <label htmlFor="login-email">Email address</label>

                                    <input
                                        id="login-email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={loginForm.email}
                                        onChange={handleLoginChange}
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label htmlFor="login-password">Password</label>

                                    <input
                                        id="login-password"
                                        type="password"
                                        name="password"
                                        placeholder="Enter your password"
                                        value={loginForm.password}
                                        onChange={handleLoginChange}
                                        autoComplete="current-password"
                                        required
                                    />
                                </div>

                                {error && !isRegister && (
                                    <p className="auth-error">{error}</p>
                                )}

                                <button
                                    className="auth-submit"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                            </form>

                            <p className="auth-switch">
                                Don't have an account?

                                <button
                                    type="button"
                                    onClick={() => switchCard(true)}
                                >
                                    Create account
                                </button>
                            </p>
                        </section>

                        {/* REGISTER SIDE */}

                        <section className="auth-card-face auth-back">
                            <div className="auth-card-heading">
                                <span className="auth-small-label">
                                    GET STARTED
                                </span>

                                <h2>Create your account</h2>

                                <p>Set up your account and start organizing.</p>
                            </div>

                            <form className="auth-form" onSubmit={handleRegister}>
                                <div className="auth-field">
                                    <label htmlFor="register-name">Full name</label>

                                    <input
                                        id="register-name"
                                        type="text"
                                        name="name"
                                        placeholder="Your name"
                                        value={registerForm.name}
                                        onChange={handleRegisterChange}
                                        autoComplete="name"
                                        maxLength={50}
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label htmlFor="register-email">Email address</label>

                                    <input
                                        id="register-email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={registerForm.email}
                                        onChange={handleRegisterChange}
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="auth-field">
                                    <label htmlFor="register-password">Password</label>

                                    <input
                                        id="register-password"
                                        type="password"
                                        name="password"
                                        placeholder="At least 8 characters"
                                        value={registerForm.password}
                                        onChange={handleRegisterChange}
                                        autoComplete="new-password"
                                        minLength={8}
                                        required
                                    />
                                </div>

                                {error && isRegister && (
                                    <p className="auth-error">{error}</p>
                                )}

                                <button
                                    className="auth-submit"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? 'Creating account...' : 'Create account'}
                                </button>
                            </form>

                            <p className="auth-switch">
                                Already have an account?

                                <button
                                    type="button"
                                    onClick={() => switchCard(false)}
                                >
                                    Login
                                </button>
                            </p>
                        </section>

                    </div>
                </div>
            </section>
        </main>
    );
}

export default AuthPage;