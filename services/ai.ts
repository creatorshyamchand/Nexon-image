
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const SEGMIND_API_KEY = 'SG_c5e07f5f228193a4';
const SEGMIND_API_URL = 'https://api.segmind.com/v1/sdxl1.0-txt2img';

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

/**
 * Professional prompt analyzer and enhancer using Gemini.
 */
export async function enhancePrompt(userPrompt: string): Promise<string> {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional prompt engineer for Stable Diffusion XL. 
      Analyze the following user idea and rewrite it into a detailed, professional, artistic prompt with keywords like 'masterpiece', '8k', 'highly detailed', 'cinematic lighting'.
      User idea: "${userPrompt}"
      Return ONLY the enhanced prompt string.`,
      config: {
        maxOutputTokens: 200,
        temperature: 0.7,
      },
    });
    return response.text?.trim() || userPrompt;
  } catch (error) {
    console.error("Error enhancing prompt:", error);
    return userPrompt;
  }
}

/**
 * Generates an image using Segmind SDXL 1.0 TXT2IMG API
 */
export async function generateImage(prompt: string, aspectRatio: string, guidance: number): Promise<string> {
  let width = 1024;
  let height = 1024;

  if (aspectRatio === '9:16') {
    width = 768;
    height = 1344;
  } else if (aspectRatio === '16:9') {
    width = 1344;
    height = 768;
  }

  const payload = {
    "prompt": prompt,
    "negative_prompt": "nude, naked, blurry, bad quality, distorted, deformed, watermark, lowres",
    "samples": 1,
    "scheduler": "dpmpp_2m",
    "num_inference_steps": 25,
    "guidance_scale": guidance,
    "seed": -1,
    "img_width": width,
    "img_height": height
  };

  const response = await fetch(SEGMIND_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': SEGMIND_API_KEY
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Segmind API error: ${errText}`);
  }

  const blob = await response.blob();
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(blob);
  });
}
