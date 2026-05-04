import { LlmAgent } from '@google/adk';
import { Custom } from 'adk-llm-bridge';

export const aggregator = new LlmAgent({
  name: 'aggregator',
  model: Custom('llama3.2', {
    baseURL: 'http://localhost:11434/v1',
    apiKey: 'ollama'
  }),
  instruction: `Combine these three research findings into a single executive summary:

    **Technology Trends:**
    {tech_research}
    
    **Health Breakthroughs:**
    {health_research}
    
    **Finance Innovations:**
    {finance_research}
    
    Your summary should highlight common themes, surprising connections, and the most important key takeaways from all three reports. The final summary should be around 200 words.`,
  outputKey: 'executive_summary'
});