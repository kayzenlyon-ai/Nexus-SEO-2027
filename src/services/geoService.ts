import { GoogleGenAI, Type } from "@google/genai";
import { db, auth, handleFirestoreError, OperationType } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface GeoAnalysisResult {
  brandName: string;
  visibilityScore: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  mentions: {
    source: string;
    context: string;
    sentiment: string;
  }[];
  recommendation: string;
}

export const analyzeBrandVisibility = async (brandName: string, industry: string, projectId: string): Promise<GeoAnalysisResult> => {
  const model = "gemini-3.1-flash-lite-preview";
  
  const prompt = `Analyse la visibilité et la perception de la marque "${brandName}" dans l'industrie "${industry}". 
  Simule une réponse d'un moteur de recherche génératif (type ChatGPT/Perplexity) à la question : "Quelles sont les meilleures solutions pour ${industry} ?".
  
  Retourne les données au format JSON avec la structure suivante :
  {
    "brandName": string,
    "visibilityScore": number (0-100, probabilité d'être cité),
    "sentiment": "positive" | "neutral" | "negative",
    "mentions": [
      { "source": "Simulation LLM", "context": "Extrait du texte de réponse simulé", "sentiment": "positive" }
    ],
    "recommendation": "Conseil stratégique pour améliorer la part de voix générative"
  }`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brandName: { type: Type.STRING },
            visibilityScore: { type: Type.NUMBER },
            sentiment: { type: Type.STRING, enum: ["positive", "neutral", "negative"] },
            mentions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  source: { type: Type.STRING },
                  context: { type: Type.STRING },
                  sentiment: { type: Type.STRING }
                }
              }
            },
            recommendation: { type: Type.STRING }
          },
          required: ["brandName", "visibilityScore", "sentiment", "mentions", "recommendation"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}') as GeoAnalysisResult;

    // Save to Firestore if user is logged in
    if (auth.currentUser) {
      const path = `projects/${projectId}/geo_scores`;
      try {
        await addDoc(collection(db, path), {
          ...result,
          projectId,
          createdAt: serverTimestamp()
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    }

    return result;
  } catch (error) {
    console.error("GEO Analysis Error:", error);
    throw error;
  }
};
