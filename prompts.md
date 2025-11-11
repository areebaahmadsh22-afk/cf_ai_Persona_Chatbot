This file documents the AI prompts I used during the development of my Cloudflare AI Chat app.

The AI helped me brainstorm ideas and guide coding steps, but all final implementation and styling were done manually.

\## 1. Building the initial chatbot

\*\*Prompt I asked:\*\*

\> "Help me build a basic chat application where the user can type a message and the AI responds, displaying messages in a scrollable chat window."

\*\*Purpose:\*\*

\- Create a simple chat interface.

\- Dynamically display user and AI messages.

\- Set up the foundation for further improvements.

\---

\## 2. Improving the UI

\*\*Prompt I asked:\*\*

\> "Make the chat app look modern and user-friendly. Add styled message bubbles for the user and AI, a nice chat container, and a send button."

\*\*Purpose:\*\*

\- Add rounded bubbles, colors, and shadows.

\- Make the chat scrollable and visually appealing.

\- Prepare the UI for different themes later.

\---

\## 3. Adding personas

\*\*Prompt I asked:\*\*

\> "Add a dropdown with different AI personas:

\> - 'Sarcastic Teenager' 😒: answers sarcastically.

\> - 'Shakespearean Poet' 🎭: answers in Shakespearean style.

\> - 'Helpful Assistant' 🤖: friendly and clear.

\> Each persona should change the AI's response style."

\*\*Purpose:\*\*

\- Let users select different AI personalities.

\- Connect the selected persona to the system prompt in the backend.

\---

\## 4. Implementing memory

\*\*Prompt I asked:\*\*

\> "Make the AI remember previous messages in the chat, so it can respond in context rather than answering each message separately."

\*\*Purpose:\*\*

\- Maintain conversation context.

\- Display messages progressively using streaming.

\---

\## 5. Theme switching

\*\*Prompt I asked:\*\*

\> "Change the app's look dynamically based on the selected persona. Use different color schemes, fonts, backgrounds, and even emojis in the dropdown."

\*\*Purpose:\*\*

\- Give each persona a unique visual identity.

\- Update colors, fonts, and chat backgrounds dynamically.

\- Improve the overall user experience.

\---

\## 6. Background & styling ideas

\*\*Prompts I asked:\*\*

\- "Add skateboards and graffiti for the teen persona background."

\- "Add flowers in the background for the Shakespearean Poet persona."

\- "Keep the Helpful Assistant clean, white, and simple."

\- "Add subtle borders to AI messages and slightly shift user messages to the right for better alignment."

\*\*Purpose:\*\*

\- Make each persona visually distinct.

\- Maintain readability and aesthetic balance.

\---

\## 7. Troubleshooting & deployment issues

\*\*Prompt I asked:\*\*

\> "The streaming response sometimes splits words or only shows one line. How can I fix this in my fetch reader loop?"

\*\*Purpose:\*\*

\- Ensure AI responses appear smoothly and completely.

\- Solve issues with partial or distorted streaming text.

\*\*Deployment Note:\*\*

\- During deployment on Wrangler, I encountered errors like:

\- CORS issues when fetching assets.

\- \`TextDecoder\` streaming misbehaving if the \`stream: true\` option wasn't used correctly.

\- These were resolved by carefully handling chunked streaming and JSON parsing.