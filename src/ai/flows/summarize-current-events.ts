'use server';
/**
 * @fileOverview Agen AI yang merangkum peristiwa terkini di Indonesia.
 *
 * - summarizeCurrentEvents - Fungsi yang menyediakan ringkasan singkat peristiwa terkini di Indonesia.
 * - SummarizeCurrentEventsInput - Tipe masukan untuk fungsi summarizeCurrentEvents.
 * - SummarizeCurrentEventsOutput - Tipe kembalian untuk fungsi summarizeCurrentEvents.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCurrentEventsInputSchema = z.object({
  query: z
    .string()
    .describe("Permintaan pengguna tentang peristiwa terkini di Indonesia."),
});
export type SummarizeCurrentEventsInput = z.infer<typeof SummarizeCurrentEventsInputSchema>;

const SummarizeCurrentEventsOutputSchema = z.object({
  summary: z
    .string()
    .describe('Ringkasan singkat peristiwa terkini di Indonesia.'),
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
  prompt: `Anda adalah asisten AI yang menyediakan ringkasan peristiwa terkini di Indonesia.

  Permintaan Pengguna: {{{query}}}

  Berikan ringkasan yang singkat dan informatif tentang peristiwa terkini yang terkait dengan permintaan pengguna. Prioritaskan relevansi dan keandalan dalam ringkasan Anda.`,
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
