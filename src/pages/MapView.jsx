import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { complaintService } from '../services/api';
import { MapPin, AlertCircle } from 'lucide-react';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapView = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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

    if (loading) {
        return (
            <div className="page-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
                <div style={{ animation: 'fadeIn 1s infinite alternate', color: 'hsl(var(--primary))' }}>
                    <MapPin size={48} />
                    <p style={{ marginTop: '1rem', fontWeight: 500 }}>Loading map...</p>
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
            <div className="page-header">
                <h1 className="page-title">Community Issues Map</h1>
                <p className="page-subtitle">See all reported issues across the city</p>
            </div>

            <div className="glass-card depth-3d" style={{ height: '600px', padding: 0 }}>
                <MapContainer
                    center={
                        complaints.find(c => c.latitude !== null && c.longitude !== null)
                            ? [complaints.find(c => c.latitude !== null && c.longitude !== null).latitude, complaints.find(c => c.latitude !== null && c.longitude !== null).longitude]
                            : [40.7128, -74.0060]
                    }
                    zoom={13}
                    style={{ height: '100%', width: '100%', borderRadius: 'var(--radius-lg)' }}
                >
                    <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    {complaints
                        .filter(c => c.latitude !== null && c.longitude !== null)
                        .map((complaint) => (
                            <Marker
                                key={complaint.id}
                                position={[complaint.latitude, complaint.longitude]}
                            >
                                <Popup>
                                    <div style={{ minWidth: '200px' }}>
                                        <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{complaint.title}</h3>
                                        <p style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'hsl(var(--text-muted))' }}>
                                            {complaint.description}
                                        </p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                                            <span className={`status-badge status-${complaint.status.toLowerCase()}`}>
                                                {complaint.status.replace('_', ' ')}
                                            </span>
                                            <span style={{ color: 'hsl(var(--text-muted))' }}>
                                                {formatDate(complaint.createdAt)}
                                            </span>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                </MapContainer>
            </div>

            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.9rem' }}>
                    Total Issues: {complaints.length}
                </p>
            </div>
        </div>
    );
};

export default MapView;