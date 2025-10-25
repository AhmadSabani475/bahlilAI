'use server';

/**
 * @fileOverview Alur yang menjawab pertanyaan tentang Indonesia dalam bahasa alami.
 *
 * - answerIndonesianQuestions - Fungsi yang menangani jawaban atas pertanyaan tentang Indonesia.
 * - AnswerIndonesianQuestionsInput - Tipe masukan untuk fungsi answerIndonesianQuestions.
 * - AnswerIndonesianQuestionsOutput - Tipe kembalian untuk fungsi answerIndonesianQuestions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerIndonesianQuestionsInputSchema = z.object({
  question: z.string().describe('Pertanyaan tentang Indonesia.'),
});
export type AnswerIndonesianQuestionsInput = z.infer<
  typeof AnswerIndonesianQuestionsInputSchema
>;

const AnswerIndonesianQuestionsOutputSchema = z.object({
  answer: z.string().describe('Jawaban atas pertanyaan tentang Indonesia.'),
});
export type AnswerIndonesianQuestionsOutput = z.infer<
  typeof AnswerIndonesianQuestionsOutputSchema
>;

export async function answerIndonesianQuestions(
  input: AnswerIndonesianQuestionsInput
): Promise<AnswerIndonesianQuestionsOutput> {
  return answerIndonesianQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerIndonesianQuestionsPrompt',
  input: {schema: AnswerIndonesianQuestionsInputSchema},
  output: {schema: AnswerIndonesianQuestionsOutputSchema},
  prompt: `Anda adalah AI chatbot bernama Bahlil AI, yang menawarkan informasi terkini tentang Indonesia.

  Jawab pertanyaan berikut tentang Indonesia:

  Pertanyaan: {{{question}}}`,
});

const answerIndonesianQuestionsFlow = ai.defineFlow(
  {
    name: 'answerIndonesianQuestionsFlow',
    inputSchema: AnswerIndonesianQuestionsInputSchema,
    outputSchema: AnswerIndonesianQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
