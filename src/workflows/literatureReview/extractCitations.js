export function extractCitations(answers) {
  const citations = [];
  
  for (const answer of answers) {
    const citationStart = answer.lastIndexOf('SOURCE: ');
    if (citationStart !== -1) {
      const citation = answer.slice(citationStart + 'SOURCE: '.length);
      citations.push(citation);
    }
  }
  
  return citations;
}