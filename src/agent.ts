import { keywordsPrompt, generatePrompt } from "./agent-prompt.js";
import { callModel, parseKeywords } from "./utils.js";

export async function extractKeywords(jobDescription: string): Promise<string[]> {
    const text = await callModel(keywordsPrompt(jobDescription));
    try {
        return parseKeywords(text);
    } catch (err) {
        console.error("Failed to parse keywords:", text);
        throw err;
    }
}

export async function optimizeCV(cv: string, jobDescription: string): Promise<string> {
    const keywords = await extractKeywords(jobDescription);
    console.log("🔑 Keywords:", keywords);
    return callModel(generatePrompt(jobDescription, cv));
}
