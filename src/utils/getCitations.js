import dotenv from 'dotenv';

dotenv.config();

const EMAIL = process.env.EMAIL || '';

export async function getCitationByDoi(doi) {
  if (!EMAIL) {
    throw new Error('EMAIL environment variable is missing from .env');
  }
  
  const url = `https://api.citeas.org/product/${doi}?email=${EMAIL}`;
  const response = await fetch(url);
  const data = await response.json();
  
  if (data.citations && data.citations.length > 0) {
    return data.citations[0].citation;
  }
  
  return null;
}