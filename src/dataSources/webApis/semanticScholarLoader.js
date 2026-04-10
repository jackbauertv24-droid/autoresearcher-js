import dotenv from 'dotenv';
import { BaseWebApiLoader } from './baseWebApiLoader.js';
import pkg from 'jaro-winkler';
const { distance } = pkg;

dotenv.config();

export class SemanticScholarLoader extends BaseWebApiLoader {
  constructor() {
    const apiKey = process.env.SEMANTIC_SCHOLAR_API_KEY;
    const headers = apiKey ? { 'x-api-key': apiKey } : {};
    super('https://api.semanticscholar.org/graph/v1/paper/search', headers);
  }

  async fetchData(searchQuery, limit = 50, yearRange = null) {
    const params = {
      query: searchQuery,
      limit,
      fields: 'title,url,abstract,authors,citationStyles,journal,citationCount,year,externalIds',
    };

    if (yearRange) {
      params.year = yearRange;
    }

    const data = await this.makeRequest('', params);
    return data.data || [];
  }

  async fetchAndSortPapers(
    searchQuery,
    limit = 50,
    topN = 20,
    yearRange = null,
    keywordCombinations = null,
    weightSimilarity = 0.5
  ) {
    let papers = [];
    const keywords = keywordCombinations || [searchQuery];

    for (const combination of keywords) {
      const results = await this.fetchData(combination, limit, yearRange);
      papers = papers.concat(results);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }

    if (papers.length === 0) {
      return [];
    }

    const maxCitations = Math.max(...papers.map(p => p.citationCount));

    for (const paper of papers) {
      const similarity = 1 - distance(searchQuery, paper.title);
      const normalizedCitationCount = paper.citationCount / maxCitations;
      paper.combinedScore = (weightSimilarity * similarity) + ((1 - weightSimilarity) * normalizedCitationCount);
    }

    const sortedPapers = papers.sort((a, b) => b.combinedScore - a.combinedScore);

    const uniquePapers = [...new Map(sortedPapers.map(p => [p.paperId, p])).values()];

    return uniquePapers.slice(0, topN);
  }
}