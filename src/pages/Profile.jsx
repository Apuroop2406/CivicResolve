import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Shield, CheckCircle, Moon, Sun } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        username: user?.username || 'johndoe',
        email: user?.email || 'john@example.com',
        bio: 'Community advocate helping make our city better.'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: Implement profile update API call
        setIsEditing(false);
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Profile</h1>
                <p className="page-subtitle">Manage your account information</p>
            </div>

            <div className="glass-panel depth-3d" style={{ padding: '2.5rem', maxWidth: '600px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1rem',
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        color: 'white'
                    }}>
                        {formData.username.charAt(0).toUpperCase()}
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>{user?.username || formData.username}</h2>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.8rem' }}>
                        <span className="badge" style={{ 
                            backgroundColor: 'hsla(var(--primary), 0.1)', 
                            color: 'hsl(var(--primary))',
                            fontSize: '0.75rem',
                            padding: '0.2rem 0.6rem',
                            borderRadius: 'var(--radius-full)',
                            fontWeight: 700,
                            textTransform: 'uppercase'
                        }}>
                            {user?.role === 'AUTHORITY' ? 'Local Authority' : 'Citizen'}
                        </span>
                    </div>
                    <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '1.5rem' }}>{user?.email || formData.email}</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label htmlFor="username" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                <User size={16} style={{ marginRight: '0.5rem' }} />
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                disabled={!isEditing}
                                style={{ width: '100%' }}
                            />
                        </div>

                        <div>
                            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                <Mail size={16} style={{ marginRight: '0.5rem' }} />
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                disabled={!isEditing}
                                style={{ width: '100%' }}
                            />
                        </div>

                        <div>
                            <label htmlFor="bio" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                                Bio
                            </label>
                            <textarea
                                id="bio"
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                disabled={!isEditing}
                                rows="3"
                                style={{ width: '100%' }}
                            />
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                            {isEditing ? (
                                <>
                                    <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn-primary">
                                        Save Changes
                                    </button>
                                </>
                            ) : (
                                <button type="button" className="btn-primary" onClick={() => setIsEditing(true)}>
                                    Edit Profile
                                </button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Profile;