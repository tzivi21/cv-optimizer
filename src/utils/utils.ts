import { genAI } from "../model/client.js";
import { model } from "../constants/constants.js";

export async function callModel(prompt: string): Promise<string> {
    const geminiModel = genAI.getGenerativeModel({ model });
    const result = await geminiModel.generateContent(prompt);
    const text = result.response.text();
    if (text) return text;
    throw new Error("Unexpected response format");
}

export function parseKeywords(text: string): string[] {
    const cleaned = text.trim();
    if (cleaned.startsWith("[")) return JSON.parse(cleaned);
    const match = cleaned.match(/\[.*\]/s);
    if (match) return JSON.parse(match[0]);
    throw new Error("No JSON array found");
}
