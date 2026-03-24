import { useState, useEffect } from 'react';
import { complaintService } from '../services/api';
import { Clock, MapPin, AlertCircle, CheckCircle, Image as ImageIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import CompleteIssueModal from '../components/CompleteIssueModal';

const Dashboard = () => {
    const { user } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedIssue, setSelectedIssue] = useState(null);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const response = await complaintService.getAll();
            setComplaints(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load complaints. Please try again later.');
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const isAuthority = user?.role === 'AUTHORITY';

    if (loading) {
        return (
            <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
                <div style={{ animation: 'fadeIn 1s infinite alternate', color: 'hsl(var(--primary))' }}>
                    <Clock size={48} />
                    <p style={{ marginTop: '1rem', fontWeight: 500 }}>Loading issues...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
                <AlertCircle size={48} color="hsl(var(--error))" style={{ margin: '0 auto 1rem' }} />
                <h2 style={{ color: 'hsl(var(--error))', marginBottom: '1rem' }}>Oops!</h2>
                <p>{error}</p>
                <button className="btn-primary" onClick={fetchComplaints} style={{ marginTop: '2rem' }}>
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 className="page-title">{isAuthority ? 'Authority Dashboard' : 'Issue Dashboard'}</h1>
                    <p className="page-subtitle">
                        {isAuthority 
                            ? 'Manage and resolve reported public issues' 
                            : 'Track and monitor reported public issues'}
                    </p>
                </div>
                <div className="glass-pill" style={{ padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600 }}>{complaints.length}</span>
                    <span style={{ color: 'hsl(var(--text-muted))' }}>Total Reports</span>
                </div>
            </div>

            {complaints.length === 0 ? (
                <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                    <h3 style={{ marginBottom: '1rem' }}>No Issues Reported Yet</h3>
                    <p style={{ color: 'hsl(var(--text-muted))' }}>Be the first to help improve your community.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {complaints.map((complaint) => (
                        <div key={complaint.id} className="glass-card depth-3d" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginRight: '1rem', lineHeight: 1.3 }}>{complaint.title}</h3>
                                    <span className={`status-badge status-${complaint.status.toLowerCase()}`}>
                                        {complaint.status.replace('_', ' ')}
                                    </span>
                                </div>

                                {complaint.imageUrl && (
                                    <div style={{ marginBottom: '1.2rem', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                                        <img
                                            src={complaint.imageUrl}
                                            alt="Issue photo"
                                            style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                                        />
                                    </div>
                                )}

                                <p style={{ color: 'hsl(var(--text-main))', fontSize: '0.95rem', marginBottom: '1.5rem', opacity: 0.9 }}>
                                    {complaint.description}
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'hsl(var(--text-muted))', fontSize: '0.85rem' }}>
                                        <MapPin size={14} />
                                        <span>{complaint.location}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'hsl(var(--text-muted))', fontSize: '0.85rem' }}>
                                        <Clock size={14} />
                                        <span>Reported on {formatDate(complaint.createdAt)}</span>
                                    </div>
                                </div>

                                {complaint.status === 'RESOLVED' && (
                                    <div className="glass-panel" style={{ 
                                        padding: '1.2rem', 
                                        borderLeft: '4px solid hsl(var(--success))',
                                        backgroundColor: 'hsla(var(--success), 0.05)',
                                        marginTop: '1rem'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'hsl(var(--success))', fontWeight: 600, marginBottom: '0.8rem' }}>
                                            <CheckCircle size={18} />
                                            <span>Resolution Proof</span>
                                        </div>
                                        {complaint.completedImageUrl && (
                                            <img 
                                                src={complaint.completedImageUrl} 
                                                alt="Resolution proof" 
                                                style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', marginBottom: '0.8rem' }}
                                            />
                                        )}
                                        <p style={{ fontSize: '0.9rem', color: 'hsl(var(--text-main))', fontStyle: 'italic' }}>
                                            "{complaint.completionDescription}"
                                        </p>
                                    </div>
                                )}

                                {isAuthority && complaint.status !== 'RESOLVED' && (
                                    <button 
                                        className="btn-primary hover-glow" 
                                        onClick={() => setSelectedIssue(complaint)}
                                        style={{ width: '100%', marginTop: '1rem', justifyCenter: 'center' }}
                                    >
                                        <CheckCircle size={18} /> Mark as Completed
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedIssue && (
                <CompleteIssueModal 
                    issue={selectedIssue} 
                    onClose={() => setSelectedIssue(null)} 
                    onComplete={fetchComplaints}
                />
            )}
        </div>
    );
};

export default Dashboard;
