'use client';
import { useState } from 'react';
import { BotMessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { handleGenerateReflection } from '@/app/actions/ai-reflection-actions';

export function AiReflection({ usageData }: { usageData: any }) {
  const [reflection, setReflection] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onGenerate = async () => {
    setIsLoading(true);
    setReflection(null);
    try {
      const result = await handleGenerateReflection(usageData);
      setReflection(result);
    } catch (error) {
      console.error(error);
      setReflection('Sorry, I had trouble generating a reflection. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BotMessageSquare className="text-primary" />
          AI Reflection
        </CardTitle>
        <CardDescription>Personalized insights on your habits.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between">
        <div className="text-sm text-muted-foreground mb-4 min-h-[100px]">
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          )}
          {reflection && <p className="whitespace-pre-wrap">{reflection}</p>}
          {!reflection && !isLoading && (
            <p>Click the button below to get an AI-powered reflection on your app usage.</p>
          )}
        </div>
        <Button onClick={onGenerate} disabled={isLoading} className="w-full">
          {isLoading ? 'Generating...' : 'Get AI Reflection'}
        </Button>
      </CardContent>
    </Card>
  );
}
