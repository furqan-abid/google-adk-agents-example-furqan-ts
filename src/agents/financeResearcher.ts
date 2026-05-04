import { LlmAgent } from "@google/adk";
import { Custom } from "adk-llm-bridge";

const financeResearcher = new LlmAgent({
  name: 'financeResearcher',
  model: Custom('llama3.2', {
    baseURL: 'http://localhost:11434/v1',
    apiKey: 'ollama'
  }),
  instruction: 'Research recent financial market trends. Include 3 key developments, their causes, and potential impacts. Keep the report concise (100 words).',
  outputKey: 'Finance_Research'
});

export { financeResearcher };
