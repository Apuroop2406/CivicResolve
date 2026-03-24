import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    return (
        <div className="page-container">
            {/* Hero Section */}
            <section className="hero">
                <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto' }}>
                    <h1 className="page-title" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                        Empower Your Community
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'hsl(var(--text-muted))', maxWidth: '640px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
                        Report public issues in seconds. From potholes to broken streetlights, we connect your concerns directly with local authorities for faster resolution.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/register" className="btn-primary hover-glow" style={{ padding: '0.8rem 2rem', fontSize: '1.1rem' }}>
                            Get Started <ArrowRight size={20} />
                        </Link>
                        <Link to="/login" className="btn-secondary" style={{ padding: '0.8rem 2rem', fontSize: '1.1rem' }}>
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section with Structured Divisions */}
            <section className="features-section">
                <div className="section-header">
                    <span className="section-subtitle">Why Choose Resolve?</span>
                    <h2 className="page-title" style={{ fontSize: '3rem' }}>Powering Civil Betterment</h2>
                </div>

                <div className="features-grid">
                    <div className="glass-card depth-3d">
                        <div className="feature-icon-wrapper">
                            <MapPin color="white" size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'white' }}>
                            Location Mapping
                        </h3>
                        <p style={{ color: 'hsl(var(--text-muted))', lineHeight: 1.6, fontSize: '1.05rem' }}>
                            Pinpoint the exact location of the issue to help authorities find and resolve problems with surgical precision.
                        </p>
                    </div>

                    <div className="glass-card depth-3d">
                        <div className="feature-icon-wrapper" style={{ borderColor: 'hsla(var(--secondary), 0.4)', background: 'hsla(var(--secondary), 0.15)' }}>
                            <Clock color="white" size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'white' }}>
                            Real-time Tracking
                        </h3>
                        <p style={{ color: 'hsl(var(--text-muted))', lineHeight: 1.6, fontSize: '1.05rem' }}>
                            Stay updated on the progress of your reports with live status updates and instant proximity notifications.
                        </p>
                    </div>

                    <div className="glass-card depth-3d">
                        <div className="feature-icon-wrapper" style={{ borderColor: 'hsla(var(--accent), 0.4)', background: 'hsla(var(--accent), 0.15)' }}>
                            <ShieldCheck color="white" size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem', color: 'white' }}>
                            Community Shield
                        </h3>
                        <p style={{ color: 'hsl(var(--text-muted))', lineHeight: 1.6, fontSize: '1.05rem' }}>
                            View all reported issues on a transparent interactive map and ensure collective accountability for your neighborhood.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
