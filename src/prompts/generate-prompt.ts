export function generatePrompt(
    jobDescription: string,
    cv: string,
    keywords: string[]
): string {
    return `
You are an expert resume optimizer.

Rules:
- Do NOT invent any experience or skills
- Only use information from the original CV
- Improve wording and clarity
- Use the provided keywords ONLY if they already exist in the CV

Important Keywords:
${keywords.join(", ")}

Job Description:
${jobDescription}

Original CV:
${cv}

Return the improved CV.
`;
}
