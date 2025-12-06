import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const MapComponent = ({ tickets }) => {
    const defaultPosition = [24.8607, 67.0011]; // Karachi default

    const getSeverityColor = (sev) => {
        switch (sev) {
            case 'High': return 'hsl(0, 80%, 60%)'; // Red
            case 'Medium': return 'hsl(40, 90%, 60%)'; // Yellow
            case 'Low': return 'hsl(140, 70%, 50%)'; // Green
            default: return 'gray';
        }
    };

    return (
        <div className="card" style={{ padding: 0, overflow: 'hidden', height: '100%', minHeight: '400px' }}>
            <MapContainer center={defaultPosition} zoom={13} style={{ height: '100%', width: '100%', background: '#242424' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {tickets.map(ticket => (
                    ticket.location ? (
                        <CircleMarker
                            key={ticket.ticket_id}
                            center={[ticket.location.lat, ticket.location.lng]}
                            radius={10}
                            pathOptions={{
                                color: getSeverityColor(ticket.severity),
                                fillColor: getSeverityColor(ticket.severity),
                                fillOpacity: 0.7,
                                weight: 2
                            }}
                        >
                            <Popup>
                                <strong style={{ color: '#333' }}>{ticket.category}</strong><br />
                                <span style={{ color: '#666' }}>{ticket.description}</span><br />
                                <span style={{ fontSize: '0.8em', color: '#888' }}>{ticket.ticket_id}</span>
                            </Popup>
                        </CircleMarker>
                    ) : null
                ))}
            </MapContainer>
        </div>
    );
};

export default MapComponent;
