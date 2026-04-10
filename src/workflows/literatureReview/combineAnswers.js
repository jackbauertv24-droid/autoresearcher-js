import { openaiCall } from '../../llms/openai.js';
import { literatureReviewPrompt } from '../../utils/prompts.js';
import { countTokens } from '../../utils/countTokens.js';

export async function combineAnswers(answers, researchQuestion, useGpt4 = false, temperature = 0.1) {
  const answerList = answers.join('\n\n');
  const prompt = literatureReviewPrompt
    .replace('{research_question}', researchQuestion)
    .replace('{answer_list}', answerList);

  const inputTokens = countTokens(prompt);
  const remainingTokens = 4080 - inputTokens;
  const maxTokens = Math.max(remainingTokens, 0);

  const review = await openaiCall(prompt, useGpt4, temperature, maxTokens);
  return review;
}