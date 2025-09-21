// This is a server-side file.
'use server';

/**
 * @fileOverview Generates AI-driven gratitude notes to offer users in dopamine overload a healthier source of dopamine.
 *
 * @function generateGratitudeNote - Generates a gratitude note based on a user-provided topic.
 * @typedef {Object} GenerateGratitudeNoteInput - Input type for the generateGratitudeNote function.
 * @typedef {Object} GenerateGratitudeNoteOutput - Output type for the generateGratitudeNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateGratitudeNoteInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic or subject for which the user is grateful.'),
});

export type GenerateGratitudeNoteInput = z.infer<
  typeof GenerateGratitudeNoteInputSchema
>;

const GenerateGratitudeNoteOutputSchema = z.object({
  note: z
    .string()
    .describe('An AI-generated gratitude note based on the topic.'),
});

export type GenerateGratitudeNoteOutput = z.infer<
  typeof GenerateGratitudeNoteOutputSchema
>;

export async function generateGratitudeNote(
  input: GenerateGratitudeNoteInput
): Promise<GenerateGratitudeNoteOutput> {
  return generateGratitudeNoteFlow(input);
}

const generateGratitudeNotePrompt = ai.definePrompt({
  name: 'generateGratitudeNotePrompt',
  input: {schema: GenerateGratitudeNoteInputSchema},
  output: {schema: GenerateGratitudeNoteOutputSchema},
  prompt: `You are an AI assistant designed to generate gratitude notes.

  Based on the user's topic, create a short and heartfelt gratitude note.

  Topic: {{{topic}}}
  Note:`,
});

const generateGratitudeNoteFlow = ai.defineFlow(
  {
    name: 'generateGratitudeNoteFlow',
    inputSchema: GenerateGratitudeNoteInputSchema,
    outputSchema: GenerateGratitudeNoteOutputSchema,
  },
  async input => {
    const {output} = await generateGratitudeNotePrompt(input);
    return output!;
  }
);
