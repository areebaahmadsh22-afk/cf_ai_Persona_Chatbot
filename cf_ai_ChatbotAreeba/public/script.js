const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const personaSelect = document.getElementById('persona-select');
const body = document.body;

let chatHistory = []; // Stores conversation for memory
let currentPersona = personaSelect.value;

// Function to apply theme based on persona
function applyTheme(persona) {
  body.classList.remove('theme-helpful', 'theme-teenager', 'theme-shakespeare');

  switch (persona) {
    case 'Helpful Assistant':
      body.classList.add('theme-helpful');
      break;
    case 'Sarcastic Teenager':
      body.classList.add('theme-teenager');
      break;
    case 'Shakespearean Poet':
      body.classList.add('theme-shakespeare');
      break;
  }
}

// When persona changes
personaSelect.addEventListener('change', () => {
  const newPersona = personaSelect.value;
  if (newPersona !== currentPersona) {
    chatHistory = [];           // clear memory
    chatWindow.innerHTML = '';  // clear chat window
    currentPersona = newPersona;
    applyTheme(currentPersona); // switch theme
  }
});

// Add a message to the chat window
function addMessage(content, sender, element) {
  const messageElement = element || document.createElement('div');

  if (!element) {
    messageElement.classList.add('message', sender);
    chatWindow.appendChild(messageElement);
  }

  messageElement.innerHTML = marked.parse(content);

  messageElement.querySelectorAll('pre code').forEach((block) => {
    hljs.highlightElement(block);
  });

  chatWindow.scrollTop = chatWindow.scrollHeight;
  return messageElement;
}

async function sendMessage() {
  const prompt = userInput.value.trim();
  if (!prompt) return;

  const persona = personaSelect.value;

  userInput.disabled = true;
  sendBtn.disabled = true;
  userInput.placeholder = "AI is responding...";

  // Show user message
  addMessage(prompt, 'user');
  userInput.value = '';

  // Placeholder for AI response
  const aiMessageElement = addMessage("Thinking...", 'ai');

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, persona, chatHistory }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let aiResponseText = '';
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const dataString = line.substring(6).trim();
        if (dataString === '[DONE]') {
          userInput.disabled = false;
          sendBtn.disabled = false;
          userInput.placeholder = "Ask anything...";
          chatHistory.push({ role: 'assistant', content: aiResponseText });
          return;
        }
        try {
          const data = JSON.parse(dataString);
          if (data.response) {
            aiResponseText += data.response;
            aiMessageElement.innerHTML = marked.parse(aiResponseText);
            aiMessageElement.querySelectorAll('pre code').forEach((block) => {
              hljs.highlightElement(block);
            });
            chatWindow.scrollTop = chatWindow.scrollHeight;
          }
        } catch (e) {
          // Ignore partial JSON
        }
      }
    }
  } catch (error) {
    addMessage('Sorry, a network error occurred.', 'ai', aiMessageElement);
    userInput.disabled = false;
    sendBtn.disabled = false;
    userInput.placeholder = "Ask anything...";
  }

  chatHistory.push({ role: 'user', content: prompt });
}

// Event listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

// Initialize theme on page load
applyTheme(currentPersona);
