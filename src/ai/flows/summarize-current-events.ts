'use server';
/**
 * @fileOverview An AI agent that summarizes current events in Indonesia.
 *
 * - summarizeCurrentEvents - A function that provides concise summaries of current events in Indonesia.
 * - SummarizeCurrentEventsInput - The input type for the summarizeCurrentEvents function.
 * - SummarizeCurrentEventsOutput - The return type for the summarizeCurrentEvents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCurrentEventsInputSchema = z.object({
  query: z
    .string()
    .describe("The user's query about current events in Indonesia."),
});
export type SummarizeCurrentEventsInput = z.infer<typeof SummarizeCurrentEventsInputSchema>;

const SummarizeCurrentEventsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of current events in Indonesia.'),
});
export type SummarizeCurrentEventsOutput = z.infer<typeof SummarizeCurrentEventsOutputSchema>;

export async function summarizeCurrentEvents(
  input: SummarizeCurrentEventsInput
): Promise<SummarizeCurrentEventsOutput> {
  return summarizeCurrentEventsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCurrentEventsPrompt',
  input: {schema: SummarizeCurrentEventsInputSchema},
  output: {schema: SummarizeCurrentEventsOutputSchema},
  prompt: `You are an AI assistant providing summaries of current events in Indonesia.

  User Query: {{{query}}}

  Provide a concise and informative summary of the current events related to the user's query. Prioritize relevance and reliability in your summary.`,
});

const summarizeCurrentEventsFlow = ai.defineFlow(
  {
    name: 'summarizeCurrentEventsFlow',
    inputSchema: SummarizeCurrentEventsInputSchema,
    outputSchema: SummarizeCurrentEventsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
