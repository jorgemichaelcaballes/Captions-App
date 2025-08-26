
import { GoogleGenAI, Type } from "@google/genai";
import type { PromptData, PostIdea } from '../types';
import { AI_TRAINING_PROMPT } from '../constants';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePostIdea(promptData: PromptData): Promise<PostIdea> {
    const { audience, painPoint, cta, tone, keywords, captionFormat } = promptData;

    const userPrompt = `${AI_TRAINING_PROMPT}
    
    **TASK:**
    Generate a complete, single Facebook post idea based on these details:
    -   **Target Audience:** ${audience}
    -   **Pain Point/Goal:** ${painPoint}
    -   **Call to Action:** ${cta}
    -   **Desired Tone:** ${tone}
    -   **Core Message/Keywords:** ${keywords}
    -   **Caption Format:** ${captionFormat}

    Your response MUST be a JSON object with three keys: 
    1. "imageSuggestion": A string describing a compelling image for the post.
    2. "caption": A string for the post's caption, following all persona, structure, and formatting rules.
    3. "hashtags": A string of relevant hashtags, separated by spaces.`;
    
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userPrompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    "imageSuggestion": { "type": Type.STRING },
                    "caption": { "type": Type.STRING },
                    "hashtags": { "type": Type.STRING }
                },
                required: ["imageSuggestion", "caption", "hashtags"]
            }
        }
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
        throw new Error("Received an empty response from the API.");
    }
    
    return JSON.parse(jsonText);
}

export async function improveCaption(textToImprove: string): Promise<string> {
    const userPrompt = `${AI_TRAINING_PROMPT}
    
    **TASK:** 
    Revise and improve the following social media caption. It is CRITICAL that you PRESERVE the existing special Unicode font characters (like 𝗮, 𝘣, 𝙘). DO NOT replace them with Markdown like ** or _. Your output must be plain text with the original Unicode styles intact. You can add relevant emojis, rephrase sentences, and improve the flow.
    
    **Caption to improve:**
    "${textToImprove}"`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userPrompt
    });

    return response.text;
}
