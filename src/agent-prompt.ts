export const generatePrompt = (jobDescription: string, cv: string) => (`
    You are an expert resume optimizer.

    Rules:
    - Do NOT invent any experience or skills.
    - Only use information that exists in the original CV.
    - Improve wording to better match the job description.
    - Add relevant keywords from the job description if they already exist in the CV.
    - Keep it truthful.

    Language:
    - If the CV is in Hebrew, respond in Hebrew.
    - Otherwise respond in the same language.

Job Description:
    ${jobDescription}

    Original CV:
    ${cv}

    Return the improved CV.
`);

export const keywordsPrompt = (jobDescription: string) => `
Extract the most important keywords from this job description.

Rules:
- Return ONLY a JSON array
- No explanations
- Focus on skills, technologies, tools, and requirements

Job Description:
${jobDescription}
`;
