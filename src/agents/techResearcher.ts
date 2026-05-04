import { LlmAgent } from '@google/adk';
import { Custom } from 'adk-llm-bridge';
export const techResearcher = new LlmAgent({
  name: 'tech_researcher',
  model: Custom('llama3.2', {
    baseURL: 'http://localhost:11434/v1',
    apiKey: 'ollama'
  }),
  instruction: 'Research the latest AI/ML trends. Include 3 key developments,the main companies involved, and the potential impact. Keep the report very concise (100 words).',
  outputKey: 'Tech_Research'
});