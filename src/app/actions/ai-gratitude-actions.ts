'use server';

import {
  generateGratitudeNote,
  GenerateGratitudeNoteInput,
} from '@/ai/flows/ai-generated-gratitude';

export async function handleGenerateNote(topic: string) {
  const input: GenerateGratitudeNoteInput = { topic };
  const result = await generateGratitudeNote(input);
  return result.note;
}
