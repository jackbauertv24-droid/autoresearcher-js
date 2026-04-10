# AutoResearcher-js

Node.js port of [autoresearcher](https://github.com/eimenhmdt/autoresearcher) - Automating scientific workflows with AI.

## Features

- Generate literature reviews from research questions
- Uses Semantic Scholar API for paper search
- Custom OpenAI-compatible API endpoint support (Ollama, local LLMs, etc.)
- APA citation formatting via citeas.org

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Required:
- `OPENAI_API_KEY` - Your OpenAI API key (or custom endpoint key)
- `EMAIL` - Your email (for citeas.org API)

Optional:
- `OPENAI_API_BASE` - Custom API endpoint (default: OpenAI)
- `OPENAI_MODEL` - Model name (default: gpt-4o-mini)
- `OPENAI_MODEL_GPT4` - GPT-4 model name (default: gpt-4o)
- `SEMANTIC_SCHOLAR_API_KEY` - For higher rate limits (get free key at https://www.semanticscholar.org/product/api)

## Usage

### CLI

```bash
node cli.js "What is the impact of AI on healthcare?"
node cli.js "Your question" -o output.txt    # Save to file
node cli.js "Your question" -g               # Use GPT-4o
```

### Library

```javascript
import { literatureReview } from './index.js';

const review = await literatureReview("What is machine learning?");
```

## Custom API Endpoints

Works with any OpenAI-compatible API:

```env
# For Ollama
OPENAI_API_BASE=http://localhost:11434/v1
OPENAI_API_KEY=ollama
OPENAI_MODEL=llama2

# For other providers
OPENAI_API_BASE=https://your-provider.com/v1
OPENAI_API_KEY=your_key
OPENAI_MODEL=your_model
```

## License

MIT