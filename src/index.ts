import "dotenv/config";
import { optimizeCV } from "./agent.js";

(async () => {
    try {
        const cv = `
Frontend Developer with 2 years of experience.

- Developed UI components using React and JavaScript
- Worked with REST APIs
- Built responsive web pages
- Collaborated with designers and backend developers
`;

        const jobDescription = `
We are looking for a Frontend Developer with experience in React, TypeScript, and modern frontend tools.

Requirements:
- Strong experience with React
- Experience with TypeScript
- Familiarity with REST APIs
- Understanding of responsive design
- Experience working in agile teams
`;

        const result = await optimizeCV(cv, jobDescription);

        console.log("\n✨ Improved CV:\n");
        console.log(result);
    } catch (err) {
        console.error("🔥 ERROR:", err);
    }
})();