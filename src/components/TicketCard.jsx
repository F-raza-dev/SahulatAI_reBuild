import React from 'react';
import { Clock, MapPin, Activity } from 'lucide-react';

const TicketCard = ({ ticket }) => {
    const getSeverityColor = (sev) => {
        switch (sev) {
            case 'High': return 'hsl(var(--severity-high))';
            case 'Medium': return 'hsl(var(--severity-medium))';
            case 'Low': return 'hsl(var(--severity-low))';
            default: return 'white';
        }
    };

    return (
        <div className="card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', borderLeft: `4px solid ${getSeverityColor(ticket.severity)}` }}>
            <div className="flex justify-between items-start">
                <span style={{ fontSize: '0.8rem', opacity: 0.6, fontFamily: 'monospace' }}>{ticket.ticket_id}</span>
                <span className={`badge ${ticket.severity.toLowerCase()}`}>{ticket.severity}</span>
            </div>

            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{ticket.category}</h3>
            <p style={{ fontSize: '0.9rem', color: 'hsl(var(--text-secondary))', lineHeight: '1.4' }}>{ticket.short_summary}</p>

            <div className="flex gap-4" style={{ marginTop: '8px', fontSize: '0.85rem', color: 'hsl(var(--text-secondary))' }}>
                <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{ticket.suggested_eta_hours}h ETA</span>
                </div>
                <div className="flex items-center gap-1">
                    <Activity size={14} />
                    <span>{ticket.department}</span>
                </div>
            </div>

            <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '0.8rem', color: ticket.status === 'Resolved' ? 'hsl(var(--severity-low))' : 'hsl(var(--severity-medium))', fontWeight: 600 }}>
                    Status: {ticket.status}
                </span>
            </div>
        </div>
    );
};

export default TicketCard;
