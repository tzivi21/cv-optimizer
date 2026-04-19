import { keywordsPrompt } from "../prompts";
import { callModel, parseKeywords } from "../utils";

export async function extractKeywords(jobDescription: string): Promise<string[]> {
    const text = await callModel(keywordsPrompt(jobDescription));
    try {
        return parseKeywords(text);
    } catch (err) {
        console.error("Failed to parse keywords:", text);
        throw err;
    }
}