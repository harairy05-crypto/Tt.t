import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this environment, we assume the key is always present.
  console.warn("API_KEY is not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getMotivationalQuote = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "أعطني اقتباسًا تحفيزيًا قصيرًا وملهمًا باللغة العربية، مناسبًا لبداية اليوم الدراسي والعبادي.",
      config: {
        temperature: 0.8,
      }
    });

    const text = response.text;

    if (!text || text.trim() === '') {
      console.error("Gemini API returned an empty response for motivational quote.");
      throw new Error("Empty response from Gemini API");
    }
    
    // Clean up potential markdown or quotes
    return text.trim().replace(/["*]/g, '');

  } catch (error) {
    console.error("Error fetching motivational quote:", error);
    return "ابدأ يومك بتفاؤل، فكل صباح هو فرصة جديدة للنجاح.";
  }
};