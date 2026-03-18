import { createStep, createWorkflow } from '@mastra/core/workflows'
import z from 'zod'
import { StackpickerInputSchema, StackpickerOutputSchema } from '../tools/stackpicker';

const stringToTechnologyObjectStep = createStep({
  id: 'stringToTechnologyObjectStep',
  description: 'Convert a string to a technology object',
  inputSchema: z.string(),
  outputSchema: StackpickerInputSchema,
  execute: async ({ inputData }) => {
    return {
      technology: inputData,
    }
  },
});

const stackpickerToolStep = createStep({
  id: 'stackpickerToolStep',
  description: 'Call the stackpicker tool',
  inputSchema: StackpickerInputSchema,
  outputSchema: StackpickerOutputSchema,
  execute: async ({ technology }, context) => {
    console.log('Context:', context);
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

const stackpickerWorkflow = createWorkflow({
  id: 'stackpickerWorkflow',
  inputSchema: z.string(),
  outputSchema: StackpickerOutputSchema,
})
.then(stringToTechnologyObjectStep)
.then(stackpickerToolStep);

stackpickerWorkflow.commit();

export { stackpickerWorkflow }
