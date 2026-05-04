import { ParallelAgent, SequentialAgent } from '@google/adk';
import { techResearcher } from '../agents/techResearcher.js';
import { healthResearcher } from '../agents/healthResearcher.js';
import { financeResearcher } from '../agents/financeResearcher.js';
import { aggregator } from '../agents/aggregator.js';

const parallelTeam = new ParallelAgent({
  name: 'parallel_team',
  subAgents: [techResearcher, healthResearcher, financeResearcher],
});

export const teamLeader = new SequentialAgent({
  name: 'team_leader',
  subAgents: [parallelTeam, aggregator],
});