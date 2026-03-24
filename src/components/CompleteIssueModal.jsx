import { useState } from 'react';
import { X, CheckCircle, Image as ImageIcon, Send, PlusCircle, Brain, ShieldCheck } from 'lucide-react';
import { complaintService } from '../services/api';

const CompleteIssueModal = ({ issue, onClose, onComplete }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [aiStatus, setAiStatus] = useState('idle'); // idle, uploading, scanning, verified, failed
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [completionDescription, setCompletionDescription] = useState('');
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedFile) {
            setError('Please upload a proof image.');
            return;
        }

        setError('');
        setIsSubmitting(true);
        setAiStatus('uploading');

        try {
            // 1. Upload the image first
            const uploadRes = await complaintService.uploadProofImage(selectedFile);
            const proofImageUrl = uploadRes.data.url;

            setAiStatus('scanning');
            // the backend now handles the 2s delay and verification logic
            
            // 2. Submit the resolution with the uploaded image URL
            await complaintService.complete(issue.id, proofImageUrl, completionDescription);
            
            setAiStatus('verified');
            setTimeout(() => {
                onComplete();
                onClose();
            }, 1000);
        } catch (err) {
            setAiStatus('failed');
            setError(err.response?.data?.message || 'AI Verification failed. Please ensure the photo is clear and matches the task.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'hsla(var(--text-main), 0.2)',
            backdropFilter: 'blur(12px) saturate(180%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            padding: '2rem'
        }}>
            <div className="glass-panel depth-3d" style={{
                width: '100%',
                maxWidth: '550px',
                padding: '2.5rem',
                position: 'relative',
                animation: 'slideUp 0.3s ease-out',
                backgroundColor: 'hsla(var(--bg-card), 0.95)',
                boxShadow: '0 25px 50px -12px rgba(var(--shadow-color), 0.25)'
            }}>
                <button 
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'none',
                        border: 'none',
                        color: 'hsl(var(--text-muted))',
                        cursor: 'pointer'
                    }}
                >
                    <X size={24} />
                </button>

                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div className="icon-badge" style={{ backgroundColor: 'hsla(var(--success), 0.1)', color: 'hsl(var(--success))', margin: '0 auto 1rem' }}>
                        <CheckCircle size={32} />
                    </div>
                    <h2 className="page-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Complete Resolution</h2>
                    <p style={{ color: 'hsl(var(--text-muted))' }}>Submit proof for: <strong>{issue.title}</strong></p>
                </div>

                {error && (
                    <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(255,0,0,0.05)', border: '1px solid rgba(255,0,0,0.1)', borderRadius: 'var(--radius-md)' }}>
                        <p style={{ color: 'hsl(var(--error))', margin: 0 }}>{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'hsl(var(--text-main))' }}>
                            <ImageIcon size={16} /> Resolution Proof (Upload Image)
                        </label>
                        <div style={{ 
                            border: '2px dashed hsla(var(--primary), 0.3)', 
                            borderRadius: 'var(--radius-sm)', 
                            padding: '1.5rem', 
                            textAlign: 'center',
                            background: 'hsla(var(--primary), 0.03)',
                            cursor: 'pointer',
                            position: 'relative',
                            transition: 'all 0.3s ease'
                        }}
                        onClick={() => document.getElementById('file-upload').click()}
                        onMouseOver={(e) => e.currentTarget.style.background = 'hsla(var(--primary), 0.08)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'hsla(var(--primary), 0.03)'}
                        >
                            {previewUrl ? (
                                <img src={previewUrl} alt="Preview" style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: 'var(--radius-sm)', boxShadow: 'var(--shadow-md)' }} />
                            ) : (
                                <div style={{ color: 'hsl(var(--text-muted))' }}>
                                    <PlusCircle size={32} style={{ margin: '0 auto 0.5rem', opacity: 0.6, color: 'hsl(var(--primary))' }} />
                                    <p style={{ fontWeight: 500 }}>Click to select or drag & drop a photo</p>
                                </div>
                            )}
                            <input 
                                id="file-upload"
                                type="file" 
                                accept="image/*" 
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'hsl(var(--text-main))', fontWeight: 600 }}>Completion Notes</label>
                        <textarea
                            name="completionDescription"
                            value={completionDescription}
                            onChange={(e) => setCompletionDescription(e.target.value)}
                            placeholder="Describe how the problem was solved..."
                            rows="4"
                            required
                            style={{ width: '100%', resize: 'none', background: 'hsla(var(--bg-main), 0.8)', border: '1.5px solid hsla(var(--primary), 0.1)' }}
                        ></textarea>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button 
                            type="button" 
                            className="btn-secondary" 
                            onClick={onClose} 
                            style={{ flex: 1 }}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="btn-primary hover-glow" 
                            style={{ flex: 2, gap: '0.5rem', position: 'relative', overflow: 'hidden' }}
                            disabled={isSubmitting}
                        >
                            {aiStatus === 'uploading' && 'Uploading Proof...'}
                            {aiStatus === 'scanning' && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <Brain className="spin-slow" size={20} /> AI Verifying...
                                </div>
                            )}
                            {aiStatus === 'verified' && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <ShieldCheck size={20} /> Verified by AI
                                </div>
                            )}
                            {aiStatus === 'idle' && (
                                <>
                                    Submit for AI Verification <Send size={18} />
                                </>
                            )}
                            {aiStatus === 'failed' && 'Retry Verification'}
                        </button>
                    </div>
                </form>
                
                {aiStatus === 'scanning' && (
                    <div style={{ 
                        position: 'absolute', 
                        top: 0, 
                        left: 0, 
                        width: '100%', 
                        height: '4px', 
                        background: 'linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)',
                        animation: 'scan-line 1.5s infinite linear'
                    }}></div>
                )}
            </div>
            
            <style>{`
                @keyframes scan-line {
                    0% { transform: translateY(0); top: 0; }
                    100% { transform: translateY(400px); top: 0; }
                }
                .spin-slow {
                    animation: spin 3s infinite linear;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default CompleteIssueModal;
