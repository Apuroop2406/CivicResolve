import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogIn } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);
        try {
            await login(formData);
            navigate('/dashboard');
        } catch (error) {
            console.error("Login failed", error);
            setError("Invalid username or password");
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-container" style={{ maxWidth: '400px', margin: '0 auto' }}>
            <div className="page-header" style={{ textAlign: 'center' }}>
                <h1 className="page-title">Login</h1>
                <p className="page-subtitle">Sign in to your account</p>
            </div>

            <div className="glass-panel depth-3d" style={{ padding: '2.5rem' }}>
                {error && (
                    <div style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid rgba(255,0,0,0.25)', borderRadius: '0.75rem', background: 'rgba(255,0,0,0.06)' }}>
                        <strong style={{ color: 'hsl(var(--danger))' }}>{error}</strong>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    <div>
                        <label htmlFor="username" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Enter your username"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                        <button type="submit" className="btn-primary hover-glow" disabled={isSubmitting} style={{ padding: '0.8rem 2.5rem', fontSize: '1.1rem', opacity: isSubmitting ? 0.7 : 1 }}>
                            {isSubmitting ? 'Logging in...' : (
                                <>
                                    Login <LogIn size={18} />
                                </>
                            )}
                        </button>
                    </div>

                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <p>Don't have an account? <Link to="/register" style={{ color: 'hsl(var(--primary))' }}>Register here</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;