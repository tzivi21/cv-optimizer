# AI CV Optimizer

An intelligent CV optimization tool powered by Claude AI that tailors your resume to match specific job descriptions. Automatically extract relevant keywords and enhance your CV to increase your chances of getting shortlisted.

## Features

- **Intelligent Keyword Extraction**: Analyzes job descriptions to identify key skills and requirements
- **CV Optimization**: Rewrites your CV to align with job-specific keywords and requirements
- **AI-Powered**: Uses Claude AI for natural language processing and intelligent matching
- **TypeScript Support**: Fully typed for better development experience
- **Environment Configuration**: Easy setup with environment variables

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager
- An Anthropic API key (get one at [https://console.anthropic.com](https://console.anthropic.com))

## Installation

1. **Clone or download the project:**
   ```bash
   cd cv-optimizer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the project root and add your Anthropic API key:
   ```env
   ANTHROPIC_API_KEY=your_api_key_here
   ```

## Usage

### Quick Start

Run the optimizer with the development command:

```bash
npm run dev
```

### Command Variations

- **Development mode** (with tsx): `npm run dev`
- **Production mode** (with ts-node): `npm start`

### Example

```typescript
import { optimizeCV } from './src/agent.js';

const cv = `
Frontend developer with experience in React and JavaScript.
Worked on building UI components and REST API integrations.
`;

const jobDescription = `
We are looking for a Frontend Developer with experience in React, TypeScript,
and working with REST APIs.
`;

const result = await optimizeCV(cv, jobDescription);
console.log(result);
```

The optimizer will:
1. Extract key requirements from the job description
2. Analyze your current CV
3. Generate an improved version that better matches the job requirements

## Project Structure

```
cv-optimizer/
├── src/
│   ├── agent.ts           # Main optimization logic
│   ├── agent-prompt.ts    # Prompt templates for CV optimization
│   ├── client.ts          # API client configuration
│   ├── constants.ts       # Project constants
│   ├── utils.ts           # Utility functions
│   └── index.ts           # Application entry point
├── package.json           # Project dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md             # This file
```

## Configuration

The project uses the following key files:

- **`.env`**: Store your Anthropic API key and other sensitive configuration
- **`tsconfig.json`**: TypeScript compiler options
- **`package.json`**: Project metadata, dependencies, and scripts

## Dependencies

- **@anthropic-ai/sdk**: Official Anthropic Claude API client
- **dotenv**: Environment variable management
- **typescript**: TypeScript language support
- **ts-node**: TypeScript execution for Node.js
- **tsx**: Fast TypeScript executor

## API Configuration

The project uses the Anthropic Claude API. Make sure your `.env` file contains:

```env
ANTHROPIC_API_KEY=sk-ant-... (your actual API key)
```

## Troubleshooting

### "API key not found" error
- Ensure your `.env` file exists in the project root
- Verify the `ANTHROPIC_API_KEY` variable is set correctly
- The key should start with `sk-ant-`

### Module resolution issues
- Make sure all dependencies are installed: `npm install`
- Clear the node_modules folder and reinstall if needed: `rm -rf node_modules && npm install`

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## License

ISC

## Support

For issues or questions about the Anthropic API, visit:
- [Anthropic Documentation](https://docs.anthropic.com)
- [Claude API Reference](https://docs.anthropic.com/claude/reference)

---

**Note**: This tool is designed to enhance your CV based on job requirements. Always ensure the optimized content accurately represents your skills and experience.
