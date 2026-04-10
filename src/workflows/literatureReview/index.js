import chalk from 'chalk';
import { SemanticScholarLoader } from '../../dataSources/webApis/semanticScholarLoader.js';
import { generateKeywordCombinations } from '../../utils/generateKeywords.js';
import { extractAnswersFromPapers } from './extractAnswers.js';
import { combineAnswers } from './combineAnswers.js';
import { extractCitations } from './extractCitations.js';

export async function literatureReview(researchQuestion, outputFile = null, useGpt4 = false) {
  const semanticScholar = new SemanticScholarLoader();

  console.log(chalk.yellow.bold(`Research question: ${researchQuestion}`));
  console.log(chalk.yellow('Auto Researcher initiated!'));

  console.log(chalk.yellow('Generating keyword combinations...'));
  const keywordCombinations = await generateKeywordCombinations(researchQuestion);
  console.log(chalk.green('Keyword combinations generated!'));

  console.log(chalk.yellow('Fetching top 20 papers...'));
  const topPapers = await semanticScholar.fetchAndSortPapers(
    researchQuestion,
    100,
    20,
    '2000-2023',
    keywordCombinations
  );
  console.log(chalk.green('Top 20 papers fetched!'));

  console.log(chalk.yellow('Extracting research findings from papers...'));
  const answers = await extractAnswersFromPapers(topPapers, researchQuestion, useGpt4);
  console.log(chalk.green('Research findings extracted!'));

  console.log(chalk.yellow('Synthesizing answers...'));
  let review = await combineAnswers(answers, researchQuestion, useGpt4);
  console.log(chalk.green('Literature review generated!'));

  const citations = extractCitations(answers);
  const referencesList = citations.map((c, i) => `${i + 1}. ${c}`).join('\n');
  review += '\n\nReferences:\n' + referencesList;

  review += '\n\nKeyword combinations used to search for papers: ';
  review += keywordCombinations.map((c, i) => `${i + 1}. ${c}`).join(', ');

  console.log(chalk.cyan('Academic Literature Review:'), review, '\n');

  if (outputFile) {
    const fs = await import('fs');
    fs.writeFileSync(outputFile, review);
    console.log(chalk.green(`Literature review saved to ${outputFile}`));
  }

  return review;
}