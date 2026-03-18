import "dotenv/config";
import { MCPClient } from '@mastra/mcp';

export const testMcpClient = new MCPClient({
  id: 'test-mcp-client',
  servers: {
    filesystem: {
      command: 'npx',
      args: ['-y', '@modelcontextprotocol/server-filesystem', './'],
    },
  },
});
