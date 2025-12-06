import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Loader2, CheckCircle, AlertTriangle, Map } from 'lucide-react';
import { analyzeIssue } from '../services/aiService';
import { saveTicket } from '../services/dbService';
import LocationPicker from './LocationPicker';
import { useAuth } from '../contexts/AuthContext';

const SubmissionForm = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        phone: '',
        email: user?.email || '',
        description: '',
        image: null,
        location: null
    });

    // Update form if user context loads later (though protected route handles this generally)
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name,
                email: user.email
            }));
        }
    }, [user]);

    const [showMap, setShowMap] = useState(false);
    const [status, setStatus] = useState('idle'); // idle, locating, processing, success, error
    const [ticketResult, setTicketResult] = useState(null);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleLocation = () => {
        setStatus('locating');
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setFormData({
                        ...formData,
                        location: {
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        }
                    });
                    setStatus('idle');
                },
                () => {
                    alert("Unable to retrieve location. Please allow location access.");
                    setStatus('idle');
                }
            );
        } else {
            alert("Geolocation is not supported by this browser.");
            setStatus('idle');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.description || !formData.name) {
            alert("Please fill in description and name.");
            return;
        }

        // Default location if missing (Demo purposes: Karachi coordinates)
        const secureFormData = {
            ...formData,
            location: formData.location || { lat: 24.8607, lng: 67.0011 }
        };

        setStatus('processing');
        try {
            const result = await analyzeIssue(secureFormData);
            saveTicket(result);
            setTicketResult(result);
            setStatus('success');
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    if (status === 'success' && ticketResult) {
        return (
            <div className="container flex flex-col items-center justify-center animate-fade-in" style={{ padding: '40px 0' }}>
                <div className="card flex flex-col items-center gap-4" style={{ maxWidth: '500px', textAlign: 'center' }}>
                    <div style={{ background: 'rgba(34, 197, 94, 0.2)', padding: '20px', borderRadius: '50%' }}>
                        <CheckCircle size={48} color="hsl(var(--severity-low))" />
                    </div>
                    <h2>Report Submitted!</h2>
                    <p style={{ color: 'hsl(var(--text-secondary))' }}>
                        Your issue has been successfully reported and assigned.
                    </p>

                    <div className="ticket-info w-full" style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                        <div className="flex justify-between" style={{ marginBottom: '8px' }}>
                            <span style={{ color: 'hsl(var(--text-secondary))' }}>Ticket ID:</span>
                            <span style={{ fontWeight: 700, fontFamily: 'monospace' }}>{ticketResult.ticket_id}</span>
                        </div>
                        <div className="flex justify-between" style={{ marginBottom: '8px' }}>
                            <span style={{ color: 'hsl(var(--text-secondary))' }}>Category:</span>
                            <span>{ticketResult.category}</span>
                        </div>
                        <div className="flex justify-between" style={{ marginBottom: '8px' }}>
                            <span style={{ color: 'hsl(var(--text-secondary))' }}>Assigned To:</span>
                            <span style={{ color: 'hsl(var(--primary-color))' }}>{ticketResult.department}</span>
                        </div>
                        <div className="flex justify-between">
                            <span style={{ color: 'hsl(var(--text-secondary))' }}>ETA:</span>
                            <span>{ticketResult.suggested_eta_hours} Hours</span>
                        </div>
                    </div>

                    <button className="btn btn-primary w-full" onClick={() => {
                        setTicketResult(null);
                        setFormData({
                            name: user?.name || '',
                            phone: '',
                            email: user?.email || '',
                            description: '',
                            image: null,
                            location: null
                        });
                        setStatus('idle');
                    }}>Report Another Issue</button>
                </div>
            </div>
        );
    }

    return (
        <div className="container animate-fade-in" style={{ padding: '40px 20px', maxWidth: '600px' }}>
            <div className="header" style={{ marginBottom: '32px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Report an Issue</h1>
                <p style={{ color: 'hsl(var(--text-secondary))' }}>
                    Describe the problem and let our AI agent handle the rest.
                </p>
            </div>

            <form className="card flex flex-col gap-4" onSubmit={handleSubmit}>
                <div>
                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        className="input"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleInputChange}
                    />
                </div>

                <div>
                    <label>Phone Number (Optional)</label>
                    <input
                        type="tel"
                        name="phone"
                        className="input"
                        placeholder="+92 300 1234567"
                        value={formData.phone}
                        onChange={handleInputChange}
                    />
                </div>

                <div>
                    <label>Email (Optional)</label>
                    <input
                        type="email"
                        name="email"
                        className="input"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                    />
                </div>

                <div>
                    <label>Describe the Issue</label>
                    <textarea
                        name="description"
                        className="input"
                        rows="4"
                        placeholder="e.g. There is a large pile of garbage on the corner of Main St."
                        value={formData.description}
                        onChange={handleInputChange}
                    ></textarea>
                </div>

                <div className="flex gap-4">
                    <div className="w-full">
                        <label>Location</label>
                        <div className="flex gap-2">
                            <button type="button" className="btn btn-secondary" style={{ flex: 1, padding: '12px' }} onClick={handleLocation} disabled={status === 'locating'}>
                                {status === 'locating' ? <Loader2 className="animate-spin" size={18} /> : <MapPin size={18} />}
                                {formData.location ? "GPS Set" : "GPS"}
                            </button>
                            <button type="button" className="btn btn-secondary" style={{ flex: 1, padding: '12px' }} onClick={() => setShowMap(true)}>
                                <Map size={18} />
                                Pick
                            </button>
                        </div>
                    </div>
                    <div className="w-full">
                        <label>Photo</label>
                        <input
                            type="file"
                            accept="image/*"
                            id="imageInput"
                            style={{ display: 'none' }}
                            onChange={(e) => {
                                const file = e.target.files[0];
                                if (file) {
                                    const reader = new FileReader();
                                    reader.onloadend = () => {
                                        setFormData({ ...formData, image: reader.result });
                                    };
                                    reader.readAsDataURL(file);
                                }
                            }}
                        />
                        <button type="button" className="btn btn-secondary w-full" onClick={() => document.getElementById('imageInput').click()}>
                            <Camera size={18} />
                            {formData.image ? "Photo Added" : "Upload Photo"}
                        </button>
                    </div>
                </div>

                <button type="submit" className="btn btn-primary w-full" disabled={status === 'processing'} style={{ marginTop: '16px' }}>
                    {status === 'processing' ? (
                        <>
                            <Loader2 className="animate-spin" /> Processing AI...
                        </>
                    ) : (
                        <>Submit Report</>
                    )}
                </button>
            </form>

            {showMap && (
                <LocationPicker
                    initialPosition={formData.location}
                    onLocationSelect={(loc) => setFormData({ ...formData, location: loc })}
                    onClose={() => setShowMap(false)}
                />
            )}
        </div>
    );
};

export default SubmissionForm;
