'use server';

import {
  generatePersonalizedInsights,
  PersonalizedInsightsInput,
} from '@/ai/flows/personalized-ai-insights';

export async function handleGenerateReflection(usageData: any) {
  const input: PersonalizedInsightsInput = {
    appUsageData: JSON.stringify(usageData),
  };
  const result = await generatePersonalizedInsights(input);
  return result.reflection;
}
