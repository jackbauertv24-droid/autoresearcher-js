import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.OPENAI_API_KEY;
const baseURL = process.env.OPENAI_API_BASE || 'https://api.openai.com/v1';
const defaultModel = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const gpt4Model = process.env.OPENAI_MODEL_GPT4 || 'gpt-4o';

if (!apiKey) {
  throw new Error('OPENAI_API_KEY environment variable is missing from .env');
}

const client = new OpenAI({
  apiKey,
  baseURL,
});

export async function openaiCall(prompt, useGpt4 = false, temperature = 0.5, maxTokens = 100) {
  const model = useGpt4 ? gpt4Model : defaultModel;
  
  const response = await client.chat.completions.create({
    model,
    messages: [{ role: 'user', content: prompt }],
    temperature,
    max_tokens: maxTokens,
    top_p: 1,
    frequency_penalty: 0,
    presence_penalty: 0,
  });
  
  return response.choices[0].message.content.trim();
}