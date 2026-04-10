import { getCitationByDoi } from '../../utils/getCitations.js';
import { extractAnswerPrompt } from '../../utils/prompts.js';
import { openaiCall } from '../../llms/openai.js';

export async function extractAnswersFromPapers(papers, researchQuestion, useGpt4 = false, temperature = 0, maxTokens = 150) {
  const answers = [];
  const defaultAnswer = 'No answer found.';

  for (const paper of papers) {
    const abstract = paper.abstract || '';
    const title = paper.title || '';
    
    let citation;
    if (paper.externalIds?.DOI) {
      citation = await getCitationByDoi(paper.externalIds.DOI);
    } else {
      citation = paper.url;
    }

    const prompt = extractAnswerPrompt
      .replace('{research_question}', researchQuestion)
      .replace('{abstract}', abstract);

    const answer = await openaiCall(prompt, useGpt4, temperature, maxTokens);

    console.log(`Processing paper: ${title}`);

    if (answer !== defaultAnswer) {
      const answerWithCitation = `${answer} SOURCE: ${citation}`;
      answers.push(answerWithCitation);
      console.log(`Answer found!`);
      console.log(answerWithCitation);
    }
  }

  return answers;
}