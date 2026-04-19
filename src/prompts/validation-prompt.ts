export const validationPrompt = (originalCV: string, improvedCV: string) => `
You are a strict but fair resume validator.

Your job is to compare the ORIGINAL CV and the IMPROVED CV.

Important distinction:
- Rewriting, rephrasing, or enhancing wording is ALLOWED
- Adding new facts, skills, technologies, or experience is NOT allowed

Rules:
- Do NOT flag stylistic improvements or wording enhancements
- ONLY flag if new factual information is introduced
- Focus on:
  - New technologies
  - New tools
  - New roles or responsibilities
  - Years of experience changes

Return:
- "VALID" if no new factual information was added
- Otherwise return a clear list of violations

ORIGINAL CV:
${originalCV}

IMPROVED CV:
${improvedCV}
`;
