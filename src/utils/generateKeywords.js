import { openaiCall } from '../llms/openai.js';
import { keywordCombinationPrompt } from './prompts.js';

export async function generateKeywordCombinations(researchQuestion) {
  const prompt = keywordCombinationPrompt.replace('{research_question}', researchQuestion);
  const response = await openaiCall(prompt, false, 0, 200);
  
  const combinations = response.split('\n');
  return combinations
    .filter(line => line.includes(': '))
    .map(line => line.split(': ')[1]);
}