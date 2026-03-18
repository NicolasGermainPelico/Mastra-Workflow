import 'dotenv/config';
import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { Observability, DefaultExporter, CloudExporter, SensitiveDataFilter } from '@mastra/observability';
import { LangfuseExporter } from '@mastra/langfuse';
import { weatherWorkflow } from './workflows/weather-workflow';
import { weatherAgent } from './agents/weather-agent';
import { stackpickerAgent } from './agents/stackpicker-agent';
import { filesystemAgent } from './agents/test-mcp-client';
import { toolCallAppropriatenessScorer, completenessScorer, translationScorer } from './scorers/weather-scorer';
import { stackpickerWorkflow } from './workflows/stackpicker-workflow';

export const mastra = new Mastra({
  workflows: { weatherWorkflow, stackpickerWorkflow },
  agents: { weatherAgent, stackpickerAgent, filesystemAgent },
  scorers: { toolCallAppropriatenessScorer, completenessScorer, translationScorer },
  storage: new LibSQLStore({
    id: "mastra-storage",
    // stores observability, scores, ... into persistent file storage
    url: "file:./mastra.db",
  }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
  observability: new Observability({
    configs: {
      default: {
        serviceName: 'mastra',
        exporters: [
          new LangfuseExporter({
            publicKey: process.env.LANGFUSE_PUBLIC_KEY,
            secretKey: process.env.LANGFUSE_SECRET_KEY,
            baseUrl: process.env.LANGFUSE_BASE_URL,
          }),
        ],
        spanOutputProcessors: [
          new SensitiveDataFilter(), // Redacts sensitive data like passwords, tokens, keys
        ],
      },
    },
  }),
  server: {
    middleware: [
      async (context, next) => {
        const requestContext = context.get("requestContext");
        const cookies = context.req.header("Cookie")
        // Improve by adding a real cookie parser here + payment check
        if (cookies?.match("paid-user")) {
          requestContext.set("paid-user", true)
          } else {
          requestContext.set("paid-user", false)
        }
        await next();
      }
    ]
  },
});
