'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a detailed description of a specific AWS architecture component.
 *
 * The flow takes an AWS component name as input and returns a detailed description of its functionality and purpose.
 *
 * @exports generateDetailedDescription - The main function to trigger the flow.
 * @exports GenerateDetailedDescriptionInput - The input type for the generateDetailedDescription function.
 * @exports GenerateDetailedDescriptionOutput - The output type for the generateDetailedDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const GenerateDetailedDescriptionInputSchema = z.object({
  componentName: z.string().describe('The name of the AWS architecture component.'),
});
export type GenerateDetailedDescriptionInput = z.infer<
  typeof GenerateDetailedDescriptionInputSchema
>;

// Define the output schema
const GenerateDetailedDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A detailed description of the AWS architecture component.'),
});
export type GenerateDetailedDescriptionOutput = z.infer<
  typeof GenerateDetailedDescriptionOutputSchema
>;

// Define the main function to trigger the flow
export async function generateDetailedDescription(
  input: GenerateDetailedDescriptionInput
): Promise<GenerateDetailedDescriptionOutput> {
  return generateDetailedDescriptionFlow(input);
}

// Define the prompt
const generateDetailedDescriptionPrompt = ai.definePrompt({
  name: 'generateDetailedDescriptionPrompt',
  input: {schema: GenerateDetailedDescriptionInputSchema},
  output: {schema: GenerateDetailedDescriptionOutputSchema},
  prompt: `You are an expert in AWS architecture. Provide a detailed description of the following AWS component: {{{componentName}}}. Focus on its functionality and purpose within a data flow context.`,
});

// Define the flow
const generateDetailedDescriptionFlow = ai.defineFlow(
  {
    name: 'generateDetailedDescriptionFlow',
    inputSchema: GenerateDetailedDescriptionInputSchema,
    outputSchema: GenerateDetailedDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateDetailedDescriptionPrompt(input);
    return output!;
  }
);
