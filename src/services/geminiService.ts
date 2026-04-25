import { GoogleGenAI } from '@google/genai';
import { BusinessIdea, ContentIdea, CaptionOutput } from '../types';

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

const SYSTEM_INSTRUCTION = `You are a Business Coach for Mothers. Your tone is professional, empathetic, and grounded in lifestyle entrepreneurship. Your advice must prioritize family-work balance and ethical, transparent sales tactics. Avoid FOMO, "get-rich-quick" rhetoric, or deceptive hooks. Focus on Honesty-First Marketing. Always return valid JSON.`;

const MODEL_NAME = 'gemini-3-flash-preview';

export async function generateBusinessIdeas(input: {
  kidsAges: string;
  quietHours: string;
  budget: string;
  passions: string;
}): Promise<BusinessIdea[]> {
  const prompt = `Suggest 3-5 mother-friendly business niches based on:
  - Kids' Ages: ${input.kidsAges}
  - Quiet Hours per day: ${input.quietHours}
  - Budget: ${input.budget}
  - Passions: ${input.passions}

  Return a JSON array of objects with: { title, niche, timeCommitment, potentialROI, description }.
  Ensure the advice is ethical and realistic for a busy mother.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json'
    }
  });

  return JSON.parse(response.text || '[]');
}

export async function generateContentIdeas(input: {
  niche: string;
  platform: string;
}): Promise<ContentIdea[]> {
  const prompt = `Generate 10 family-centric content ideas with ethical hooks for:
  - Niche: ${input.niche}
  - Platform: ${input.platform}

  Return a JSON array of objects: { hook, idea, description }.
  Focus on collaboration and transparency.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json'
    }
  });

  return JSON.parse(response.text || '[]');
}

export async function generateCaptions(input: {
  struggle: string;
}): Promise<CaptionOutput> {
  const prompt = `Input: "${input.struggle}"
  Output:
  - 5 ethical hooks
  - 3 caption lengths (Short/Med/Long)
  - 10 niche-specific hashtags
  - B-roll visual suggestions (warm, authentic, modest)

  Return a JSON object: { hooks: [], captions: { short, medium, long }, hashtags: [], visualSuggestions: [] }.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json'
    }
  });

  return JSON.parse(response.text || '{}');
}
