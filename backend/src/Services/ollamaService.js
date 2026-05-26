import axios from 'axios';

export const generateAIResponse = async (prompt) => {
  const baseUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
  const model = process.env.OLLAMA_MODEL || 'falcon';
  const timeout = Number(process.env.OLLAMA_TIMEOUT_MS) || 60000;

  try {
    const response = await axios.post(
      `${baseUrl}/api/generate`,
      {
        model,
        prompt,
        stream: false,
      },
      {
        timeout,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    const enhancedContent = String(response.data?.response ?? '').trim();

    if (!enhancedContent) {
      throw new Error('Ollama returned an empty response');
    }

    return enhancedContent;
  } catch (error) {
    const ollamaMessage =
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      'Unknown Ollama error';

    console.error('Ollama Error:', ollamaMessage);
    throw new Error(`Failed to generate AI response: ${ollamaMessage}`);
  }
};
