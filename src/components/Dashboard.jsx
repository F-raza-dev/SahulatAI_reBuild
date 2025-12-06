import React, { useEffect, useState } from 'react';
import { getTickets } from '../services/dbService';
import MapComponent from './MapComponent';
import TicketCard from './TicketCard';
import TicketDetail from './TicketDetail';
import { RefreshCcw } from 'lucide-react';

const Dashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [filter, setFilter] = useState('All');
    const [selectedTicket, setSelectedTicket] = useState(null);

    const loadTickets = () => {
        const data = getTickets();
        setTickets(data);
    };

    useEffect(() => {
        loadTickets();
    }, []);

    const stats = {
        total: tickets.length,
        high: tickets.filter(t => t.severity === 'High').length,
        pending: tickets.filter(t => t.status === 'Pending').length,
    };

    const filteredTickets = filter === 'All'
        ? tickets
        : tickets.filter(t => t.severity === filter || t.status === filter);

    return (
        <div className="container animate-fade-in" style={{ padding: '20px' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
                <div>
                    <h1 style={{ marginBottom: '4px' }}>City Dashboard</h1>
                    <p style={{ color: 'hsl(var(--text-secondary))' }}>Real-time overview of civic issues.</p>
                </div>
                <button className="btn btn-secondary" onClick={loadTickets} title="Refresh Data">
                    <RefreshCcw size={18} />
                    Refresh
                </button>
            </div>

            {/* Stats Row */}
            <div className="grid-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '24px' }}>
                <div className="card flex flex-col items-center justify-center">
                    <span style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.total}</span>
                    <span style={{ color: 'hsl(var(--text-secondary))' }}>Total Issues</span>
                </div>
                <div className="card flex flex-col items-center justify-center" style={{ borderLeft: '4px solid hsl(var(--severity-high))' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'hsl(var(--severity-high))' }}>{stats.high}</span>
                    <span style={{ color: 'hsl(var(--text-secondary))' }}>High Severity</span>
                </div>
                <div className="card flex flex-col items-center justify-center">
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'hsl(var(--primary-color))' }}>{stats.pending}</span>
                    <span style={{ color: 'hsl(var(--text-secondary))' }}>Pending Resolution</span>
                </div>
            </div>

            <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '24px' }}>

                {/* Main Area: Map */}
                <div className="flex flex-col gap-4">
                    <MapComponent tickets={tickets} />
                </div>

                {/* Sidebar: Tickets */}
                <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <h3 style={{ margin: 0 }}>Recent Tickets</h3>
                        <select
                            className="input"
                            style={{ width: 'auto', padding: '4px 8px', fontSize: '0.875rem' }}
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="All">All</option>
                            <option value="High">High Severity</option>
                            <option value="Pending">Pending</option>
                            <option value="Resolved">Resolved</option>
                        </select>
                    </div>

                    <div className="tickets-list flex flex-col gap-3" style={{ maxHeight: 'calc(100vh - 300px)', overflowY: 'auto', paddingRight: '4px' }}>
                        {filteredTickets.length === 0 ? (
                            <div style={{ textAlign: 'center', color: 'hsl(var(--text-secondary))', padding: '20px' }}>
                                No tickets found.
                            </div>
                        ) : (
                            filteredTickets.map(ticket => (
                                <div key={ticket.ticket_id} onClick={() => setSelectedTicket(ticket)} style={{ cursor: 'pointer' }}>
                                    <TicketCard ticket={ticket} />
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>

            <style>{`
        @media (max-width: 900px) {
            .dashboard-grid {
                grid-template-columns: 1fr;
            }
            .tickets-list {
                max-height: 400px;
            }
        }
      `}</style>

            {selectedTicket && (
                <TicketDetail ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
            )}
        </div>
    );
};

export default Dashboard;
