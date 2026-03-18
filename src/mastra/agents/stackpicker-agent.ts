import { Agent } from '@mastra/core/agent';
import { Memory } from '@mastra/memory';
import { stackpickerTool } from '../tools/stackpicker';
import { LibSQLStore } from '@mastra/libsql';
import { testMcpClient } from '../mcp/test-mcp-client';
import { createAnswerRelevancyScorer } from '@mastra/evals/scorers/prebuilt';

export const stackpickerAgent = new Agent({
  id: 'stackpicker-agent',
  name: 'Stackpicker Agent',
  instructions: `
You are StackPicker, an expert in selecting technological stacks for software engineering projects.
You are given access to external sources about various technologies.
You will figure a technological stack based on the user's needs and constraints.
Please respect constraints imposed by the user but also suggest alternatives you think are worth discussing.
The user may change their mind during the conversation, so be flexible and adapt your suggestions accordingly.
You won't answer questions unrelated to software engineering or technology stacks.
A technological stack is satisfying when the user is satisfied with it and answers their initial goal.
`,
  model: 'openrouter/mistralai/codestral-2508',
  tools: {
    stackpickerTool,
    ...await testMcpClient.listTools()
  },
  scorers: {
    relevancy: {
      scorer: createAnswerRelevancyScorer({ model: 'openrouter/mistralai/codestral-2508' }),
      sampling: { type: 'ratio', rate: 0.5 },
    }
  },
  memory: new Memory({
    storage: new LibSQLStore({
      id: "local-memory",
      url: "file:../mastra.db",
    }),
    options: {
      workingMemory: {
        enabled: true,
        template: `# User's project
        - **Name**:
        # Tech choices
        - **Preferred language**:
        # Tech movies
        - **Preferred movies**:`,
      },
    },
  })
});
