import { GoogleGenAI, Type } from "@google/genai";
import { CheckInData, AnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';

// Fallback mock data in case API key is missing or fails, ensuring the UI always works
const MOCK_RESULT: AnalysisResult = {
  diagnosis: "Síndrome de Princesa Cansada",
  prescription: "Um abraço de urso de 5 minutos e chocolate imediato.",
  cuteNote: "Você é a coisa mais linda desse mundo, mesmo brava! ❤️"
};

export const analyzeGirlfriendStatus = async (data: CheckInData): Promise<AnalysisResult> => {
  if (!apiKey) {
    console.warn("API Key missing, returning mock data");
    return new Promise(resolve => setTimeout(() => resolve(MOCK_RESULT), 2000));
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      Aja como um "Médico do Amor" fofo e engraçado analisando o estado atual da minha namorada.
      Aqui estão os dados vitais dela de hoje:
      - Nível de Humor (0-100, onde 0 é brava, 100 é feliz): ${data.mood}
      - Nível de Fome (0-100, onde 100 é faminta/agressiva): ${data.hunger}
      - Quanto ela ama o namorado (0-100): ${data.love}
      - Fofoca/Pensamento do dia: "${data.gossip}"

      Com base nisso, gere um diagnóstico engraçado, uma prescrição fofa (ex: beijinhos, comida, dengo) e uma nota final romântica.
      Se o nível de fome for alto, sugira comida urgentemente. Se o amor for baixo, faça uma piada dramática.
      Seja curto, use emojis e fale em português do Brasil de forma jovem e divertida.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING, description: "A funny medical diagnosis name" },
            prescription: { type: Type.STRING, description: "What the boyfriend needs to do to fix it" },
            cuteNote: { type: Type.STRING, description: "A short romantic closing sentence" }
          },
          required: ["diagnosis", "prescription", "cuteNote"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return MOCK_RESULT;
  }
};