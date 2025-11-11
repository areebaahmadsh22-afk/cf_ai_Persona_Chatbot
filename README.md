\# Cloudflare AI Chat Assistant

A fully-featured, streaming AI chat application built on the Cloudflare Developer Platform. This project showcases a robust, low-latency conversational AI with features like different personality selection all running on serverless infrastructure.

\*\*Live Demo:\*\* \[<https://my-ai-app.areeba-cloud.workers.dev/\>](<https://my-ai-app.areeba-cloud.workers.dev/>)

\## Features

\- \*\*Real-time Streaming:\*\* AI responses are streamed word-by-word for a fast, interactive user experience, powered by the Streams API.

\- \*\*AI Personas:\*\* Users can select different personalities for the AI (e.g., Helpful Assistant, Sarcastic Teenager), demonstrating dynamic control over the LLM's system prompts.

\- \*\*Conversation Memory:\*\* The AI remembers the context of the current conversation, allowing for natural, follow-up questions.

\- \*\*Serverless Backend:\*\* Built entirely on Cloudflare Workers, providing global low-latency performance and scalability.

\- \*\*Workers AI Integration:\*\* Leverages the Llama 3 language model running directly on the Cloudflare network.

\- \*\*Professional UI/UX:\*\* A clean, responsive, and modern dark-mode chat interface with user-friendly features like a disabled input state during AI responses.

\- \*\*Markdown & Code Rendering:\*\* The AI's responses are parsed as Markdown, correctly rendering lists, bold text, and syntax-highlighted code blocks.

\## Tech Stack

\- \*\*AI:\*\* Cloudflare Workers AI (Llama 3 Model)

\- \*\*Backend & Logic:\*\* Cloudflare Workers

\- \*\*Frontend Hosting:\*\* Cloudflare Pages (via Worker static asset serving)

\- \*\*Deployment:\*\* Wrangler CLI

\- \*\*Frontend Libraries:\*\*

\- \`marked.js\` for Markdown parsing.

\- \`highlight.js\` for code syntax highlighting.

\---

\## Running Instructions

\### Prerequisites

\- Node.js and npm installed.

\- A Cloudflare account.

\### 1. Local Development

1\. \*\*Clone the Repository:\*\*

\`\`\`bash

git clone \[your-github-repo-url\]

cd \[your-repo-name\]

\`\`\`

2\. \*\*Install Dependencies:\*\*

\`\`\`bash

npm install

\`\`\`

3\. \*\*Authenticate with Cloudflare:\*\*

This command will open a browser window to log you into your Cloudflare account.

\`\`\`bash

npx wrangler login

\`\`\`

4\. \*\*Run the Local Development Server:\*\*

\`\`\`bash

npx wrangler dev

\`\`\`

The application will be running and accessible at \`<http://localhost:8787\`>.

\### 2. Deployment

1\. \*\*Deploy to Cloudflare:\*\*

This single command will build and deploy the application to the Cloudflare network.

\`\`\`bash

npx wrangler deploy

\`\`\`

Upon completion, Wrangler will provide you with the live \`.workers.dev\` URL for your project.

\---

\## Project Structure

The project follows a clean separation of concerns, making it easy to maintain and scale.