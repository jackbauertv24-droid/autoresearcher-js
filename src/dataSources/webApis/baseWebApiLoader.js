import dotenv from 'dotenv';

dotenv.config();

export class BaseWebApiLoader {
  constructor(baseUrl, headers = {}) {
    this.baseUrl = baseUrl;
    this.headers = headers;
  }

  async makeRequest(endpoint, params = {}, retries = 5, delay = 3000) {
    const url = new URL(endpoint, this.baseUrl);
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, value);
      }
    });

    for (let i = 0; i < retries; i++) {
      const response = await fetch(url.toString(), {
        headers: this.headers
      });
      if (response.ok) {
        return response.json();
      }
      
      if (response.status === 429 && i < retries - 1) {
        console.log(`Rate limited, waiting ${delay}ms before retry...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
        continue;
      }
      
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  }
}