export const keywordsPrompt = (jobDescription: string) => `
Extract the most important keywords from this job description.

Rules:
- Return ONLY a JSON array
- No explanations
- Focus on skills, technologies, tools, and requirements

Job Description:
${jobDescription}
`;
