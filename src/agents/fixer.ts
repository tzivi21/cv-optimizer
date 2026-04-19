import { callModel } from "../utils";

export async function fixCV(
  originalCV: string,
  improvedCV: string,
  validationFeedback: string
): Promise<string> {
  const prompt = `
You are a resume correction agent.

Your job:
Fix the IMPROVED CV based on the validation feedback.

Rules:
- Remove or correct ONLY the problematic parts
- Do NOT add new information
- Stay faithful to the ORIGINAL CV
- Keep improvements that are valid

Validation feedback:
${validationFeedback}

ORIGINAL CV:
${originalCV}

CURRENT IMPROVED CV:
${improvedCV}

Return the corrected CV only.
`;

  return await callModel(prompt);
}