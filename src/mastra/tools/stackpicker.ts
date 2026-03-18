import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

/** Schéma Zod pour l'entrée du tool stackpicker. Réutilisable (validation, autres tools, etc.). */
export const StackpickerInputSchema = z.object({
  technology: z
    .string()
    .max(100)
    .describe('The name of the technology to check on Wikipedia.'),
});

export const StackpickerOutputSchema = z.object({
  technology: z.string(),
  description: z.string(),
  exists: z.boolean(),
  url: z.string(),
});

export const stackpickerTool = createTool({
  id: 'get-stackpicker',
  description: 'Check if a technology does exist on Wikipedia',
  inputSchema: StackpickerInputSchema,
  outputSchema: StackpickerOutputSchema,
  execute: async ({ technology }, context) => {
      console.log('Request context:',context.requestContext);
      const response = await fetch(`https://en.wikipedia.org/wiki/${technology}`);
      if (!response.ok) {
      console.error(`Wikipedia API error: ${response.statusText}`);
      return {
        technology: technology,
        description: 'Technology not found',
        exists: false,
        url: '',
      };
    }
      return {
        technology: technology,
        description: 'Technology found',
        exists: true,
        url: response.url,
      };
    },
});
