'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { generateGratitudeNote, GenerateGratitudeNoteInput } from '@/ai/flows/ai-generated-gratitude';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles } from 'lucide-react';

const formSchema = z.object({
  topic: z.string().min(3, 'Please enter a topic.').max(100),
});

async function handleGenerateNote(topic: string) {
  'use server';
  const input: GenerateGratitudeNoteInput = { topic };
  const result = await generateGratitudeNote(input);
  return result.note;
}

export function GratitudeJournal() {
  const [note, setNote] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { topic: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setNote(null);
    try {
      const result = await handleGenerateNote(values.topic);
      setNote(result);
    } catch (error) {
      console.error(error);
      setNote('Could not generate a note. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="p-4 space-y-6">
      <p className="text-sm text-muted-foreground">
        Tell us something you're grateful for, and our AI will help you write a beautiful note of appreciation.
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="topic"
            render={({ field }) => (
              <FormItem>
                <FormLabel>I'm grateful for...</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., a sunny day, a good friend, a warm cup of coffee" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? 'Generating...' : 'Generate Note'}
          </Button>
        </form>
      </Form>
      {(isLoading || note) && (
        <Card>
          <CardContent className="p-6">
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ) : (
              <div className="flex items-start gap-4">
                 <Sparkles className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                 <p className="text-sm">{note}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
