import "dotenv/config";
import { optimizeCV } from "./agent.js";

(async () => {
    try {
        const cv = `
Frontend developer with experience in React and JavaScript.
Worked on building UI components and REST API integrations.
`;

        const jobDescription = `
We are looking for a Frontend Developer with experience in React, TypeScript,
and working with REST APIs. ידע ב-UX יתרון.
`;

        const result = await optimizeCV(cv, jobDescription);

        console.log("\n✨ Improved CV:\n");
        console.log(result);
    } catch (err) {
        console.error("🔥 ERROR:", err);
    }
})();