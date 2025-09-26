// SummarizeRecipeInstructions story implementation.
'use server';

/**
 * @fileOverview Summarizes recipe instructions into key steps.
 *
 * - summarizeRecipeInstructions - A function that summarizes recipe instructions.
 * - SummarizeRecipeInstructionsInput - The input type for the summarizeRecipeInstructions function.
 * - SummarizeRecipeInstructionsOutput - The return type for the summarizeRecipeInstructions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeRecipeInstructionsInputSchema = z.object({
  instructions: z
    .string()
    .describe('The full instructions of the recipe to summarize.'),
});
export type SummarizeRecipeInstructionsInput = z.infer<
  typeof SummarizeRecipeInstructionsInputSchema
>;

const SummarizeRecipeInstructionsOutputSchema = z.object({
  summary: z
    .string()
    .describe('The summarized instructions with key steps for the recipe.'),
});
export type SummarizeRecipeInstructionsOutput = z.infer<
  typeof SummarizeRecipeInstructionsOutputSchema
>;

export async function summarizeRecipeInstructions(
  input: SummarizeRecipeInstructionsInput
): Promise<SummarizeRecipeInstructionsOutput> {
  return summarizeRecipeInstructionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeRecipeInstructionsPrompt',
  input: {schema: SummarizeRecipeInstructionsInputSchema},
  output: {schema: SummarizeRecipeInstructionsOutputSchema},
  prompt: `Summarize the following recipe instructions into key steps for faster understanding.\n\nInstructions:\n{{{instructions}}}`, 
});

const summarizeRecipeInstructionsFlow = ai.defineFlow(
  {
    name: 'summarizeRecipeInstructionsFlow',
    inputSchema: SummarizeRecipeInstructionsInputSchema,
    outputSchema: SummarizeRecipeInstructionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
