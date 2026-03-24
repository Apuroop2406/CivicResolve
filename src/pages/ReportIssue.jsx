import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { complaintService } from '../services/api';
import { Send, Image as ImageIcon, MapPin, Crosshair } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const ReportIssue = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState([]);
    const [selectedFileName, setSelectedFileName] = useState('');
    const [imagePreview, setImagePreview] = useState(null);
    const [fileLoading, setFileLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        imageUrl: '',
        latitude: null,
        longitude: null
    });

    const LocationMarker = () => {
        useMapEvents({
            click(e) {
                const { lat, lng } = e.latlng;
                setFormData(prev => ({
                    ...prev,
                    latitude: lat,
                    longitude: lng,
                    location: prev.location || `Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`
                }));
            },
        });

        return formData.latitude && formData.longitude ? (
            <Marker position={[formData.latitude, formData.longitude]} />
        ) : null;
    };

    const handleDetectLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setFormData(prev => ({
                    ...prev,
                    latitude,
                    longitude,
                    location: prev.location || `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`
                }));
            },
            (error) => {
                console.error("Error getting location:", error);
                alert("Unable to retrieve your location. Please ensure location services are enabled.");
            }
        );
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileLoading(true);
        setSelectedFileName(file.name);

        const reader = new FileReader();
        reader.onload = () => {
            setFormData(prev => ({ ...prev, imageUrl: reader.result }));
            setImagePreview(reader.result);
            setFileLoading(false);
        };
        reader.onerror = () => {
            console.error('Failed to read file');
            setFileLoading(false);
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (fileLoading) {
            alert('Still processing your photo — please wait a moment and try again.');
            return;
        }
        setErrors([]);
        setIsSubmitting(true);
        try {
            await complaintService.create(formData);
            navigate('/dashboard');
        } catch (error) {
            const apiErrors = error?.response?.data?.errors;
            if (Array.isArray(apiErrors)) {
                setErrors(apiErrors);
            } else {
                console.error("Failed to submit issue", error);
                alert("Failed to submit issue. Please try again.");
            }
            setIsSubmitting(false);
        }
    };

    return (
        <div className="page-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="page-header" style={{ textAlign: 'center' }}>
                <h1 className="page-title">Report an Issue</h1>
                <p className="page-subtitle">Help us improve the community by reporting problems</p>
            </div>

            <div className="glass-panel depth-3d" style={{ padding: '2.5rem' }}>
                {errors.length > 0 && (
                    <div style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid rgba(255,0,0,0.25)', borderRadius: '0.75rem', background: 'rgba(255,0,0,0.06)' }}>
                        <strong style={{ display: 'block', marginBottom: '0.5rem' }}>Please fix the following:</strong>
                        <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
                            {errors.map((err, idx) => (
                                <li key={idx} style={{ color: 'hsl(var(--danger))' }}>
                                    {err.field ? `${err.field}: ` : ''}{err.message}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    <div>
                        <label htmlFor="title" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Issue Title</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g., Deep Pothole on Main St."
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="location" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Location</label>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }}>
                                <MapPin size={18} />
                            </div>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Specific address or landmark"
                                style={{ paddingLeft: '2.5rem' }}
                                required
                            />
                        </div>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={handleDetectLocation}
                            style={{ marginTop: '0.75rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                        >
                            <MapPin size={16} /> Detect My Location
                        </button>
                        {formData.latitude && (
                            <p style={{ fontSize: '0.8rem', color: 'hsl(var(--success))', marginTop: '0.5rem', textAlign: 'center' }}>
                                Coordinates captured: {formData.latitude.toFixed(4)}, {formData.longitude.toFixed(4)}
                            </p>
                        )}

                        <div style={{ height: '300px', width: '100%', marginTop: '1rem', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid hsla(var(--text-main), 0.1)' }}>
                            <MapContainer
                                center={[17.3850, 78.4867]} // Default center (e.g., Hyderabad)
                                zoom={11}
                                style={{ height: '100%', width: '100%' }}
                            >
                                <TileLayer
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                />
                                <LocationMarker />
                            </MapContainer>
                            <div style={{ padding: '0.5rem', background: 'hsla(var(--bg-dark), 0.5)', fontSize: '0.75rem', textAlign: 'center', color: 'hsl(var(--text-muted))' }}>
                                <Crosshair size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                                Click on the map to pin the exact location
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Please provide details about the issue..."
                            rows="5"
                            required
                        ></textarea>
                    </div>

                    <div style={{ padding: '1.5rem', border: '1px dashed hsla(var(--text-main), 0.2)', borderRadius: 'var(--radius-md)', textAlign: 'center', background: 'hsla(var(--bg-dark), 0.3)' }}>
                        <ImageIcon size={32} color="hsl(var(--text-muted))" style={{ marginBottom: '0.5rem' }} />
                        <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '1rem' }}>Upload photos of the issue (optional)</p>
                        <button type="button" className="btn-secondary" onClick={handleFileSelect} style={{ fontSize: '0.9rem', padding: '0.4rem 1rem' }}>
                            Browse Files
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={handleFileChange}
                        />
                        {selectedFileName && (
                            <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', marginTop: '0.75rem' }}>
                                Selected: <strong>{selectedFileName}</strong>
                            </p>
                        )}
                        {imagePreview && (
                            <img
                                src={imagePreview}
                                alt="Selected preview"
                                style={{ marginTop: '1rem', maxWidth: '100%', borderRadius: '0.75rem', border: '1px solid hsla(var(--text-main), 0.2)' }}
                            />
                        )}
                        <p style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', marginTop: '0.5rem' }}>JPG, PNG up to 5MB</p>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                        <button type="submit" className="btn-primary hover-glow" disabled={isSubmitting || fileLoading} style={{ padding: '0.8rem 2.5rem', fontSize: '1.1rem', opacity: isSubmitting || fileLoading ? 0.7 : 1 }}>
                            {isSubmitting ? 'Submitting...' : fileLoading ? 'Processing photo...' : (
                                <>
                                    Submit Report <Send size={18} />
                                </>
                            )}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default ReportIssue;
