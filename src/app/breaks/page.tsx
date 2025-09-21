import { BrainCircuit, Wind } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BreathingExercise } from "@/components/breathing-exercise";
import { GratitudeJournal } from "@/components/gratitude-journal";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function BreaksPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Take a Break</h1>
        <p className="text-muted-foreground">
          Choose a quick activity to reset your mind and find a healthier dopamine hit.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Dialog>
          <DialogTrigger asChild>
            <Card className="cursor-pointer hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Wind className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle>2-Minute Breathing</CardTitle>
                    <CardDescription>Calm your nervous system and refocus.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">Start Exercise</Button>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Breathing Exercise</DialogTitle>
            </DialogHeader>
            <BreathingExercise />
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Card className="cursor-pointer hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Gratitude Journal</CardTitle>
                    <CardDescription>Generate a note of gratitude with AI.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="secondary" className="w-full">Open Journal</Button>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Gratitude Journal</DialogTitle>
            </DialogHeader>
            <GratitudeJournal />
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
