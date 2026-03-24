import { useState, useEffect } from 'react';
import { complaintService } from '../services/api';
import { MapPin, Clock, TrendingUp, AlertTriangle } from 'lucide-react';

const LocationTracking = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [locationStats, setLocationStats] = useState({});

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const response = await complaintService.getAll();
            setComplaints(response.data);
            calculateLocationStats(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to load complaints. Please try again later.');
            setLoading(false);
        }
    };

    const calculateLocationStats = (complaints) => {
        const stats = {};
        complaints.forEach(complaint => {
            const location = complaint.location;
            if (!stats[location]) {
                stats[location] = {
                    total: 0,
                    reported: 0,
                    in_progress: 0,
                    resolved: 0,
                    closed: 0
                };
            }
            stats[location].total++;
            const status = complaint.status.toLowerCase();
            if (stats[location][status] !== undefined) {
                stats[location][status]++;
            }
        });
        setLocationStats(stats);
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    if (loading) {
        return (
            <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
                <div style={{ animation: 'fadeIn 1s infinite alternate', color: 'hsl(var(--primary))' }}>
                    <MapPin size={48} />
                    <p style={{ marginTop: '1rem', fontWeight: 500 }}>Loading location data...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
                <AlertTriangle size={48} color="hsl(var(--error))" style={{ margin: '0 auto 1rem' }} />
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
            <div className="page-header">
                <h1 className="page-title">Location Tracking</h1>
                <p className="page-subtitle">Monitor issues by location and track resolution progress</p>
            </div>

            {/* Stats Overview */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-card depth-3d" style={{ textAlign: 'center' }}>
                    <MapPin size={32} color="hsl(var(--primary))" style={{ marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{Object.keys(locationStats).length}</h3>
                    <p style={{ color: 'hsl(var(--text-muted))' }}>Locations Tracked</p>
                </div>
                <div className="glass-card depth-3d" style={{ textAlign: 'center' }}>
                    <TrendingUp size={32} color="hsl(var(--accent))" style={{ marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{complaints.length}</h3>
                    <p style={{ color: 'hsl(var(--text-muted))' }}>Total Issues</p>
                </div>
                <div className="glass-card depth-3d" style={{ textAlign: 'center' }}>
                    <Clock size={32} color="hsl(var(--warning))" style={{ marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                        {complaints.filter(c => c.status === 'REPORTED').length}
                    </h3>
                    <p style={{ color: 'hsl(var(--text-muted))' }}>Pending Issues</p>
                </div>
            </div>

            {/* Location Details */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {Object.entries(locationStats).map(([location, stats]) => (
                    <div key={location} className="glass-card">
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={20} />
                            {location}
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'hsl(var(--primary))' }}>{stats.total}</div>
                                <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Total</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'hsl(var(--success))' }}>{stats.resolved}</div>
                                <div style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))' }}>Resolved</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                            <span className="status-badge status-reported">Reported: {stats.reported}</span>
                            <span className="status-badge status-in_progress">In Progress: {stats.in_progress}</span>
                            <span className="status-badge status-closed">Closed: {stats.closed}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Issues by Location */}
            <div className="glass-card" style={{ marginTop: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Recent Issues</h3>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {complaints.slice(0, 5).map((complaint) => (
                        <div key={complaint.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid hsla(var(--text-main), 0.1)', borderRadius: 'var(--radius-sm)' }}>
                            <div>
                                <h4 style={{ marginBottom: '0.25rem' }}>{complaint.title}</h4>
                                <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>{complaint.location}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span className={`status-badge status-${complaint.status.toLowerCase()}`}>
                                    {complaint.status.replace('_', ' ')}
                                </span>
                                <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.8rem', marginTop: '0.25rem' }}>
                                    {formatDate(complaint.createdAt)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LocationTracking;