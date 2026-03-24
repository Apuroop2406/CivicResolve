import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, LayoutDashboard, PlusCircle, LogIn, LogOut, UserPlus, User, Map, BarChart3, Sun, Moon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
    const location = useLocation();
    const { user, logout } = useAuth();

    const getLinkClass = (path) => {
        return `nav-link ${location.pathname === path ? 'active' : ''}`;
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="nav-brand">
                    <img src="/favicon.png" alt="CivicResolve" style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-sm)', filter: 'drop-shadow(0 0 10px hsla(var(--primary), 0.5))' }} />
                    <span>Civic<span style={{ color: "hsl(var(--primary))" }}>Resolve</span></span>
                </Link>
                <div className="nav-links">
                    <Link to="/dashboard" className={getLinkClass('/dashboard')}>
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>
                    <Link to="/map" className={getLinkClass('/map')}>
                        <Map size={20} />
                        Map View
                    </Link>
                    <Link to="/tracking" className={getLinkClass('/tracking')}>
                        <BarChart3 size={20} />
                        Tracking
                    </Link>

                    {user ? (
                        <>
                            <Link to="/report" className="btn-primary btn-nav hover-glow">
                                <PlusCircle size={18} />
                                Report Issue
                            </Link>
                            <Link to="/profile" className={getLinkClass('/profile')}>
                                <User size={18} />
                                Profile
                            </Link>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div className="nav-user-info">
                                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.username}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'hsl(var(--primary))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        {user.role === 'AUTHORITY' ? 'Local Authority' : 'Citizen'}
                                    </div>
                                </div>
                                <button onClick={logout} className="btn-secondary" style={{ padding: '0.5rem 1rem' }}>
                                    Logout <LogOut size={16} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className={getLinkClass('/login')}>
                                <LogIn size={18} />
                                Login
                            </Link>
                            <Link to="/register" className="btn-primary btn-nav hover-glow">
                                <UserPlus size={18} />
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
