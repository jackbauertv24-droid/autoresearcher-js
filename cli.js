#!/usr/bin/env node
import dotenv from 'dotenv';
import { Command } from 'commander';
import { literatureReview } from './src/workflows/literatureReview/index.js';

dotenv.config();

const program = new Command();

program
  .name('autoresearcher')
  .description('Automating scientific workflows with AI')
  .version('1.0.0');

program
  .argument('<research_question>', 'The research question to generate a literature review for')
  .option('-o, --output <file>', 'Output file path to save the literature review')
  .option('-g, --gpt4', 'Use GPT-4o instead of GPT-4o-mini', false)
  .action(async (researchQuestion, options) => {
    try {
      await literatureReview(researchQuestion, options.output, options.gpt4);
    } catch (error) {
      console.error('Error:', error.message);
      process.exit(1);
    }
  });

program.parse();