'use server';

/**
 * @fileOverview AI-powered reflections on user app usage patterns.
 *
 * - generatePersonalizedInsights - A function that takes app usage data and returns personalized insights.
 * - PersonalizedInsightsInput - The input type for the generatePersonalizedInsights function.
 * - PersonalizedInsightsOutput - The return type for the generatePersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedInsightsInputSchema = z.object({
  appUsageData: z
    .string()
    .describe(
      'JSON string containing the user app usage data, including screen time, app usage duration, and usage peaks at night.'
    ),
});
export type PersonalizedInsightsInput = z.infer<typeof PersonalizedInsightsInputSchema>;

const PersonalizedInsightsOutputSchema = z.object({
  reflection: z
    .string()
    .describe(
      'A personalized reflection on the users app usage patterns, providing insights and empathetic nudges for healthier habits.'
    ),
});
export type PersonalizedInsightsOutput = z.infer<typeof PersonalizedInsightsOutputSchema>;

export async function generatePersonalizedInsights(
  input: PersonalizedInsightsInput
): Promise<PersonalizedInsightsOutput> {
  return personalizedInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedInsightsPrompt',
  input: {schema: PersonalizedInsightsInputSchema},
  output: {schema: PersonalizedInsightsOutputSchema},
  prompt: `You are a digital wellness companion. Your goal is to provide users with personalized reflections on their app usage patterns, helping them understand their dopamine-driven behaviors and make informed decisions about their digital habits.

  Speak in a friendly, non-judgmental tone — like a supportive friend, not a strict parent. Offer empathetic nudges and suggestions for healthier habits.

  Here is the user's app usage data:
  {{appUsageData}}

  Based on this data, provide a personalized reflection to the user:
  `,
});

const personalizedInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedInsightsFlow',
    inputSchema: PersonalizedInsightsInputSchema,
    outputSchema: PersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
