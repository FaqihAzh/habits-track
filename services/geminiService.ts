
import { GoogleGenAI, Type } from "@google/genai";
import { Habit, InsightData } from "../types";

export const getHabitInsights = async (habits: Habit[]): Promise<InsightData | null> => {
  if (habits.length === 0) return null;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const habitSummary = habits.map(h => ({
    name: h.name,
    category: h.category,
    completionCount: h.completedDates.length,
    streak: h.streak,
    goal: h.goal
  }));

  const prompt = `Analyze the following habit tracking data and provide coaching insights. 
  Data: ${JSON.stringify(habitSummary)}
  
  Focus on identifying patterns, giving specific advice for weak habits, and providing a high-quality motivational quote. 
  Answer in Indonesian language (Bahasa Indonesia).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: "A brief summary of current progress" },
            suggestions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3-4 specific actionable suggestions"
            },
            motivationalQuote: { type: Type.STRING, description: "A relevant motivational quote" }
          },
          required: ["summary", "suggestions", "motivationalQuote"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching AI insights:", error);
    return null;
  }
};
