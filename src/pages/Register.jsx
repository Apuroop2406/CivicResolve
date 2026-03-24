import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserPlus } from 'lucide-react';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'USER'
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setIsSubmitting(true);
        try {
            await register({
                username: formData.username,
                email: formData.email,
                password: formData.password,
                role: formData.role
            });
            navigate('/dashboard');
        } catch (error) {
            console.error("Registration failed", error);
            if (error.response) {
                console.log("Error response data:", error.response.data);
            }
            setError(error?.response?.data?.message || "Registration failed. Please try again.");
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-container" style={{ maxWidth: '400px', margin: '0 auto' }}>
            <div className="page-header" style={{ textAlign: 'center' }}>
                <h1 className="page-title">Register</h1>
                <p className="page-subtitle">Create your account</p>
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
                            placeholder="Choose a username"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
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
                            placeholder="Create a password"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm your password"
                            required
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 500 }}>Register As</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <label className={`glass-card ${formData.role === 'USER' ? 'hover-glow' : ''}`} style={{ 
                                padding: '0.75rem', 
                                cursor: 'pointer', 
                                textAlign: 'center',
                                border: formData.role === 'USER' ? '2px solid hsl(var(--primary))' : '1px solid hsla(var(--text-main), 0.1)',
                                transition: 'all 0.3s ease'
                            }}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="USER"
                                    checked={formData.role === 'USER'}
                                    onChange={handleChange}
                                    style={{ display: 'none' }}
                                />
                                <span style={{ fontWeight: formData.role === 'USER' ? 600 : 400 }}>Citizen</span>
                            </label>
                            <label className={`glass-card ${formData.role === 'AUTHORITY' ? 'hover-glow' : ''}`} style={{ 
                                padding: '0.75rem', 
                                cursor: 'pointer', 
                                textAlign: 'center',
                                border: formData.role === 'AUTHORITY' ? '2px solid hsl(var(--primary))' : '1px solid hsla(var(--text-main), 0.1)',
                                transition: 'all 0.3s ease'
                            }}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="AUTHORITY"
                                    checked={formData.role === 'AUTHORITY'}
                                    onChange={handleChange}
                                    style={{ display: 'none' }}
                                />
                                <span style={{ fontWeight: formData.role === 'AUTHORITY' ? 600 : 400 }}>Local Authority</span>
                            </label>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                        <button type="submit" className="btn-primary hover-glow" disabled={isSubmitting} style={{ padding: '0.8rem 2.5rem', fontSize: '1.1rem', opacity: isSubmitting ? 0.7 : 1 }}>
                            {isSubmitting ? 'Registering...' : (
                                <>
                                    Register <UserPlus size={18} />
                                </>
                            )}
                        </button>
                    </div>

                </form>

                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                    <p>Already have an account? <Link to="/login" style={{ color: 'hsl(var(--primary))' }}>Login here</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;