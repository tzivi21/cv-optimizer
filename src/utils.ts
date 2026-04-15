import { client } from "./client.js";
import { model, max_tokens } from "./constants.js";

export async function callModel(prompt: string): Promise<string> {
    const response = await client.messages.create({
        model,
        max_tokens,
        messages: [{ role: "user", content: prompt }],
    });

    const content = response.content[0];
    if (content?.type === "text") return content.text;
    throw new Error("Unexpected response format");
}

export function parseKeywords(text: string): string[] {
    const cleaned = text.trim();
    if (cleaned.startsWith("[")) return JSON.parse(cleaned);
    const match = cleaned.match(/\[.*\]/s);
    if (match) return JSON.parse(match[0]);
    throw new Error("No JSON array found");
}
