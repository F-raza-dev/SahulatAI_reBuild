/**
 * dbService.js
 * Handles data persistence using LocalStorage.
 */

const DB_KEY = 'sahaulat_tickets';

export const getTickets = () => {
    const data = localStorage.getItem(DB_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveTicket = (ticket) => {
    const tickets = getTickets();
    const newTickets = [ticket, ...tickets];
    localStorage.setItem(DB_KEY, JSON.stringify(newTickets));
    return ticket;
};

export const updateTicketStatus = (ticketId, status, message) => {
    const tickets = getTickets();
    const updatedTickets = tickets.map(t => {
        if (t.ticket_id === ticketId) {
            return {
                ...t,
                status,
                deptMessage: message,
                deptLastUpdated: new Date().toISOString()
            };
        }
        return t;
    });
    localStorage.setItem(DB_KEY, JSON.stringify(updatedTickets));
    return updatedTickets;
};
