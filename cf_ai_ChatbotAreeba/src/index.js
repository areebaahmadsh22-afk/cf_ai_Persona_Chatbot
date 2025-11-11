export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/chat' && request.method === 'POST') {
      try {
        const { prompt, persona, chatHistory } = await request.json();

        // Define personas
        const personas = {
          "Sarcastic Teenager": "You are a bored and sarcastic teenager who answers questions with reluctance and eye-rolling disdain.",
          "Shakespearean Poet": "You must answer every question in the grand and eloquent style of William Shakespeare, using thee, thou, and thy.",
          "Helpful Assistant": "You are a friendly, helpful, and enthusiastic AI assistant. Be clear and encouraging.",
        };

        const systemPrompt = personas[persona] || personas["Helpful Assistant"];

        // If chatHistory is empty, add system prompt
        const messages = chatHistory && chatHistory.length > 0
          ? [...chatHistory]
          : [{ role: 'system', content: systemPrompt }];

        // Add current user message
        messages.push({ role: 'user', content: prompt });

        const stream = await env.AI.run('@cf/meta/llama-3-8b-instruct', {
          messages: messages,
          stream: true,
          max_tokens: 2048
        });

        return new Response(stream, {
          headers: { 'Content-Type': 'text/event-stream' }
        });

      } catch (e) {
        console.error(e);
        return new Response(JSON.stringify({ error: e.message }), { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
