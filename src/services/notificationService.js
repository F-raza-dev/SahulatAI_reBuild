/**
 * notificationService.js
 * Handles sending notifications to departments and citizens.
 */

const DEPT_EMAILS = {
    "Electricity Board": "ke.complain@gmail.com", // K-Electric default
    "Water & Sewage": "wasa.complain@gmail.com",
    "Municipal Services": "kmc.complain@gmail.com",
    "Roads Department": "kmc.complain@gmail.com", // Assuming KMC handles roads too
    "Animal Control": "kmc.complain@gmail.com",
    "General Complaints": "kmc.complain@gmail.com"
};

// Map some categories to specific emails if they differ from Dept Name
// (Although we route by Dept, this is a safety fallback)

export const sendNotification = async (ticket, type) => {
    // Simulator delay
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log(`[Notification Service] Sending ${type} email...`);

    if (type === 'DEPARTMENT') {
        const recipient = DEPT_EMAILS[ticket.department] || "admin@sahaulatai.com";

        const emailBody = `
      TO: ${recipient}
      SUBJECT: [Urgent] ${ticket.severity} Severity - ${ticket.category} Report (#${ticket.ticket_id})
      
      ------------------
      TICKET ID: ${ticket.ticket_id}
      SEVERITY: ${ticket.severity}
      CATEGORY: ${ticket.category}
      
      DESCRIPTION: ${ticket.description}
      SUMMARY: ${ticket.short_summary}
      
      LOCATION: https://www.google.com/maps?q=${ticket.location?.lat},${ticket.location?.lng}
      
      REPORTER: ${ticket.name} (${ticket.phone || "No phone"})
      USER EMAIL: ${ticket.email || "Not provided"}
      
      IMAGE: ${ticket.image ? "Attached (Base64)" : "None"}
      ------------------
      
      Please take immediate action.
    `;
        console.log(emailBody);

        // Future: Call Backend API or EmailJS here
        // await emailjs.send(...)

    } else if (type === 'USER' && ticket.email) {
        console.log(`Sending User Confirmation to ${ticket.email}...`);
        // User confirmation logic
    }

    return true;
};
