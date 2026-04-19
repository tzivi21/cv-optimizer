import { extractKeywords, fixCV, validateCV } from "./agents";
import { FIX_CV_CHANCES } from "./constants/constants.js";
import { generatePrompt } from "./prompts";
import { callModel } from "./utils";

export async function optimizeCV(
    cv: string,
    jobDescription: string
): Promise<string> {
    const keywords = await extractKeywords(jobDescription);
    console.log("🔑 Keywords:", keywords);

    let improved = await callModel(generatePrompt(jobDescription, cv, keywords));

    for (let i = 0; i < FIX_CV_CHANCES; i++) {
        console.log(`🧠 Iteration: ${i + 1}`);

        const validation = await validateCV(cv, improved);
        console.log("🧪 Validation:", validation);

        if (validation.trim().includes("VALID")) {
            return improved;
        }

        console.log("🔧 Fixing CV...");
        improved = await fixCV(cv, improved, validation);
    }

    return improved;
}
