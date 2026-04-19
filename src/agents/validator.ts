import { validationPrompt } from "../prompts";
import { callModel } from "../utils";

export async function validateCV(
    originalCV: string,
    improvedCV: string
): Promise<string> {
    return await callModel(validationPrompt(originalCV, improvedCV));
}