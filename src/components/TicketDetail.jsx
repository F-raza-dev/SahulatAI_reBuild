import React from 'react';
import { X, Clock, MapPin, Activity, Calendar } from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';

const TicketDetail = ({ ticket, onClose }) => {
    if (!ticket) return null;

    return (
        <div className="modal-overlay" style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '20px'
        }}>
            <div className="card animate-fade-in" style={{
                width: '100%', maxWidth: '700px', maxHeight: '90vh',
                overflowY: 'auto', position: 'relative', padding: '0'
            }}>

                {/* Header */}
                <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                        <div className="flex gap-2 items-center" style={{ marginBottom: '8px' }}>
                            <span className={`badge ${ticket.severity.toLowerCase()}`}>{ticket.severity} Priority</span>
                            <span style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))', fontFamily: 'monospace' }}>#{ticket.ticket_id}</span>
                        </div>
                        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>{ticket.category} Issue</h2>
                    </div>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                        <X size={24} />
                    </button>
                </div>

                {/* Body */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Status Section */}
                    <div className="flex gap-4" style={{ background: 'hsl(var(--bg-input))', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                        <div className="flex-1">
                            <span style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>Status</span>
                            <div style={{ fontWeight: 600, fontSize: '1.1rem', color: ticket.status === 'Resolved' ? 'hsl(var(--severity-low))' : 'hsl(var(--primary-color))' }}>
                                {ticket.status}
                            </div>
                        </div>
                        <div className="flex-1">
                            <span style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>Assigned Dept</span>
                            <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{ticket.department}</div>
                        </div>
                        <div className="flex-1">
                            <span style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>ETA</span>
                            <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{ticket.suggested_eta_hours} Hours</div>
                        </div>
                    </div>

                    {/* Description & Image grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Description</h3>
                            <p style={{ lineHeight: '1.6', color: 'hsl(var(--text-secondary))' }}>
                                {ticket.description}
                            </p>

                            <div style={{ marginTop: '24px' }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '12px' }}>Reporter Info</h3>
                                <div className="flex flex-col gap-2" style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>
                                    <div className="flex items-center gap-2">
                                        <Activity size={16} /> {ticket.name}
                                    </div>
                                    {ticket.phone && (
                                        <div className="flex items-center gap-2">
                                            <Activity size={16} /> {ticket.phone}
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} /> {new Date(ticket.timestamp).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            {ticket.image ? (
                                <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <img src={ticket.image} alt="Report" style={{ width: '100%', height: 'auto', display: 'block' }} />
                                </div>
                            ) : (
                                <div style={{ height: '200px', background: 'hsl(var(--bg-input))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'hsl(var(--text-secondary))', borderRadius: 'var(--radius-md)' }}>
                                    No Image Provided
                                </div>
                            )}

                            {/* Tiny Map Snippet */}
                            <div style={{ height: '150px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                                {ticket.location && (
                                    <MapContainer center={ticket.location} zoom={14} zoomControl={false} dragging={false} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
                                        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                                        <Marker position={ticket.location} />
                                    </MapContainer>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TicketDetail;
