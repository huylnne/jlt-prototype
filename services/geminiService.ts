import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Quiz, QuizType, DictionaryResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Constants for models
const TEXT_MODEL = 'gemini-2.5-flash';

/**
 * Generates a list of quiz questions based on the provided script.
 */
export const generateQuizFromScript = async (script: string, count: number = 3): Promise<Quiz[]> => {
  const prompt = `Generate ${count} multiple-choice quiz questions based on the following text. 
  The output must be a JSON array. 
  Text: "${script.substring(0, 2000)}..."`;

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        options: { type: Type.ARRAY, items: { type: Type.STRING } },
        correctAnswer: { type: Type.INTEGER, description: "Index of the correct option (0-3)" },
        explanation: { type: Type.STRING },
        type: { type: Type.STRING, enum: [QuizType.MULTIPLE_CHOICE] }
      },
      required: ["question", "options", "correctAnswer", "explanation", "type"]
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      // Map to ensure IDs exist
      return data.map((q: any, idx: number) => ({
        ...q,
        id: `gen_${Date.now()}_${idx}`
      }));
    }
    return [];
  } catch (error) {
    console.error("Gemini Quiz Gen Error:", error);
    return [];
  }
};

/**
 * Looks up a word definition in context.
 */
export const lookupWord = async (word: string, contextSentence: string): Promise<DictionaryResult | null> => {
  const prompt = `Define the word "${word}" as it is used in this sentence: "${contextSentence}". Return JSON.`;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      word: { type: Type.STRING },
      definition: { type: Type.STRING, description: "Vietnamese definition" },
      type: { type: Type.STRING, description: "Part of speech" },
      example: { type: Type.STRING, description: "An example sentence" }
    },
    required: ["word", "definition", "type", "example"]
  };

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as DictionaryResult;
    }
    return null;
  } catch (error) {
    console.error("Gemini Lookup Error:", error);
    return {
      word,
      definition: "Lỗi kết nối AI",
      type: "Unknown",
      example: ""
    };
  }
};

/**
 * Explains a concept or grammar point.
 */
export const explainConcept = async (query: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: `Explain this English concept briefly in Vietnamese: ${query}`,
    });
    return response.text || "Không thể giải thích.";
  } catch (error) {
    return "Lỗi dịch vụ AI.";
  }
};

/**
 * Generates a short context/setting description (Overview).
 */
export const generateContextDescription = async (script: string): Promise<string> => {
  const prompt = `Write a short, immersive context description (approx 20 -30 words) for the following script. 
  Your task is to write a **short description in English** summarizing the situation or context of the dialogue.  
  The description should be natural, in narrative style, and convey who is doing what, how they feel, or what is happening, without translating each line and summarize.  

  Example:

  Dialogue:  
  A: Hey, you look tired. Did you sleep enough last night?  
  B: Not really. I stayed up finishing a project.  

  Description:  
  A notices that B looks tired and asks if he didn’t sleep well last night.

  Now, write a similar description for the following script:  
  
  Script: "${script.substring(0, 2000)}..."`;

  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: prompt,
    });
    return response.text || "Could not generate overview.";
  } catch (error) {
    console.error("Gemini Overview Error:", error);
    return "Unable to generate context overview at this time.";
  }
};