import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from "../config";
import { sendNotification } from "./notificationService";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const generateTicketId = () => {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    return `SAH-${year}-${random}`;
};

export const analyzeIssue = async (submission) => {
    const { description, image, location } = submission;

    let prompt = `
    You are an AI assistant for a civic issue reporting app.
    Analyze the following report and return a strict JSON object with NO markdown formatting.
    
    Report Description: "${description}"
    
    Task:
    1. Detect the Category from: "Garbage", "Water Leakage", "Road Damage", "Electricity", "Drainage", "Animal", "Other".
    2. Detect Severity: "High", "Medium", "Low".
       - High: Fire, spark, flood, collapse, danger to life.
       - Medium: Blocked road, significant leak, smell.
       - Low: Minor cosmetic, small debris.
    3. Assign Department:
       - Municipal Services (Garbage)
       - Water & Sewage (Water/Drainage)
       - Roads Department (Roads)
       - Electricity Board (Electricity)
       - Animal Control (Animal)
       - General Complaints (Other)
    4. Estimate suggested_eta_hours (High=24, Medium=48, Low=72).
    5. Generate a short_summary (max 10 words).
    
    Output JSON format:
    {
      "category": "string",
      "severity": "string",
      "department": "string",
      "suggested_eta_hours": number,
      "short_summary": "string"
    }
  `;

    try {
        let result;
        if (image) {
            // Image is expected to be a Base64 string (data:image/jpeg;base64,...)
            // Remove header if present
            const base64Data = image.split(',')[1];

            const imagePart = {
                inlineData: {
                    data: base64Data,
                    mimeType: "image/jpeg",
                },
            };

            result = await model.generateContent([prompt, imagePart]);
        } else {
            result = await model.generateContent(prompt);
        }

        const response = await result.response;
        const text = response.text();

        // Clean markdown code blocks if Gemini mimics them
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(jsonString);

        const ticket = {
            ...submission,
            ...data,
            ticket_id: generateTicketId(),
            status: 'Pending',
            timestamp: new Date().toISOString()
        };

        // Trigger notification
        sendNotification(ticket, 'DEPARTMENT');

        return ticket;

    } catch (error) {
        console.error("Gemini API Error:", error);
        // Fallback if AI fails
        return {
            ...submission,
            category: "Other",
            severity: "Medium",
            department: "General Complaints",
            ticket_id: generateTicketId(),
            suggested_eta_hours: 48,
            short_summary: "Manual review required (AI Error)",
            status: 'Pending',
            timestamp: new Date().toISOString()
        };
    }
};
