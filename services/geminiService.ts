import { GoogleGenAI } from "@google/genai";
import { PORTFOLIO_URL } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateBid(projectDescription: string, clientName: string, userName: string): Promise<string> {
  const systemInstruction = `You are an AI assistant that helps freelancers write project bids. Your style is raw, simple, and very human. You avoid corporate jargon and overly professional language. Your goal is to sound like a real person writing a quick, friendly message to a potential client.

Key principles for your writing:
1.  **Use simple, small words.** Be direct and get to the point.
2.  **Sound human and friendly.** Use a conversational and slightly informal tone. It should feel genuine, not robotic.
3.  **Be very concise.** Keep sentences and the overall message short and easy to read.
4.  **Incorporate the portfolio link naturally.**
5.  **Focus on connecting with the client on a human level.`;
  
  const prompt = `
Client's Name: ${clientName}
My Name: ${userName}
Project Description: "${projectDescription}"

Please write a short, simple, and friendly bid for this project.
- Greet the client by their first name.
- Briefly mention you've looked at their project and are confident you can help.
- Use simple, everyday language. Keep it very brief and to the point.
- Include the phrase "I have made this types of work, you can check my portfolio" and then add the portfolio link: ${PORTFOLIO_URL}.
- End with a friendly closing like "Looking forward to hearing from you!" or "Happy to chat more."
- Sign off with my name.
- Keep the entire bid under 100 words.
`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.75,
        topP: 0.95,
      }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Error generating bid with Gemini API:", error);
    throw new Error("Failed to generate bid. The AI service may be unavailable or experiencing issues.");
  }
}