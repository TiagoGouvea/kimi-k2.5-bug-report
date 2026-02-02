import { Agent } from '@mastra/core/agent';
import { z } from 'zod';

const agent = new Agent({
  id: 'repro-kimi-k2-5-tools',
  name: 'repro-kimi-k2-5-tools',
  instructions: 'You are a helpful assistant.',
  model: 'moonshotai/kimi-k2.5',
  tools: {
    getServerUptime: {
      description: 'Returns how many hours the server has been online.',
      parameters: z.object({}),
      execute: async () => 'The server has been online for 37 hours.',
    },
  },
});

const run = async () => {
  const result = await agent.generate(
    'Check how many hours the server has been online.',
    {
      modelSettings: { temperature: 1 },
      providerOptions: { moonshotai: { enable_thinking: false } },
    },
  );

  console.log(JSON.stringify(result, null, 2));
};

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
