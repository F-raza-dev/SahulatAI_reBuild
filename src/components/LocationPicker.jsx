import React, { useState, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { MapPin } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet marker icons in React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const DraggableMarker = ({ position, setPosition }) => {
    const markerRef = useRef(null);

    const eventHandlers = useMemo(
        () => ({
            dragend() {
                const marker = markerRef.current;
                if (marker != null) {
                    setPosition(marker.getLatLng());
                }
            },
        }),
        [setPosition],
    );

    return (
        <Marker
            draggable={true}
            eventHandlers={eventHandlers}
            position={position}
            ref={markerRef}>
            <Popup minWidth={90}>
                <span>Drag to adjust location</span>
            </Popup>
        </Marker>
    );
};

const LocationPicker = ({ initialPosition, onLocationSelect, onClose }) => {
    const [position, setPosition] = useState(initialPosition || { lat: 24.8607, lng: 67.0011 });

    const confirmLocation = () => {
        onLocationSelect(position);
        onClose();
    };

    return (
        <div className="location-picker-overlay" style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <div className="card location-picker-modal" style={{
                width: '90%', maxWidth: '600px', height: '80vh',
                display: 'flex', flexDirection: 'column', padding: '0', overflow: 'hidden'
            }}>
                <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>Select Location</h3>
                    <button className="btn btn-secondary" style={{ padding: '4px 8px' }} onClick={onClose}>Close</button>
                </div>

                <div style={{ flex: 1, position: 'relative' }}>
                    <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
                        <TileLayer
                            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                            attribution='&copy; OpenStreetMap contributors'
                        />
                        <DraggableMarker position={position} setPosition={setPosition} />
                    </MapContainer>
                </div>

                <div style={{ padding: '16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                    <p style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))', marginBottom: '12px' }}>
                        Selected: {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
                    </p>
                    <button className="btn btn-primary w-full" onClick={confirmLocation}>
                        Confirm Location
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LocationPicker;
