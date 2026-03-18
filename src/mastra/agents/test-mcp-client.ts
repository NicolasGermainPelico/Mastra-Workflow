import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { testMcpClient } from '../mcp/test-mcp-client';

export const filesystemAgent = new Agent({
  id: 'filesystem-agent',
  name: 'Filesystem Agent',
  instructions: `You are a helpful assistant that can read and write files using the filesystem tools.
When asked to save results, write them to a file.`,
  model: 'openrouter/mistralai/codestral-2508',
  tools: await testMcpClient.listTools(),
  memory: new Memory(),
});
