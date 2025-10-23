import { GoogleGenAI } from "@google/genai";
import type { GeneratedModel } from '../types';
import { CODE_GENERATOR_PROMPT, ANALYZER_PROMPT } from './ai/prompts';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const sanitizeCode = (code: string): string => {
  // Remove markdown fences
  const cleaned = code.replace(/^```(tsx|typescript|jsx|javascript)?\n|```$/g, '');
  return cleaned.trim();
};

export const generate3DScene = async (prompt: string): Promise<GeneratedModel> => {
  try {
    // Step 1: Generate the 3D model code
    const codeGenResponse = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: `Prompt: "${prompt}"`,
      config: {
        systemInstruction: CODE_GENERATOR_PROMPT,
        temperature: 0.7,
        tools: [{googleSearch: {}}],
      },
    });
    
    const generatedCode = sanitizeCode(codeGenResponse.text);

    if (!generatedCode) {
      throw new Error("AI failed to generate the component code.");
    }

    // Step 2: Analyze the generated code
    const analysisResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User Prompt: "${prompt}"\n\nGenerated Code:\n${generatedCode}`,
      config: {
        systemInstruction: ANALYZER_PROMPT,
        temperature: 0.4,
        tools: [{googleSearch: {}}],
      },
    });

    const analysis = analysisResponse.text;

    if (!analysis) {
      throw new Error("AI failed to generate the model analysis.");
    }

    return { code: generatedCode, analysis };

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("Invalid API Key. Please check your configuration.");
    }
    throw new Error("Failed to generate 3D scene. The model may have returned an unsafe or empty response.");
  }
};