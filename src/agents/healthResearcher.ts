import { LlmAgent } from "@google/adk";
import { Custom } from "adk-llm-bridge";

const healthResearcher = new LlmAgent({
  name: 'healthResearcher',
  model: Custom('llama3.2', {
    baseURL: 'http://localhost:11434/v1',
    apiKey: 'ollama'
  }),  instruction: 'Research recent medical breakthroughs. Include 3 significant advances, their practical applications, and estimated timelines. Keep the report concise (100 words).',
  outputKey: 'Health_Research'
});

export { healthResearcher };