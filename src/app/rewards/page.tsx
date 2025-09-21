import { Award, Shield, Trophy, Zap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const badges = [
  {
    icon: Shield,
    title: "Focus Warrior",
    description: "Avoided doomscrolling for a full night.",
    unlocked: true,
  },
  {
    icon: Trophy,
    title: "Mindful Master",
    description: "Completed 10 breathing exercises.",
    unlocked: true,
  },
  {
    icon: Zap,
    title: "Digital Detoxer",
    description: "Kept your Dopamine Meter in the green zone for a week.",
    unlocked: true,
  },
  {
    icon: Award,
    title: "Streak Starter",
    description: "Logged in for 3 consecutive days.",
    unlocked: false,
  },
    {
    icon: Shield,
    title: "Night Owl Tamer",
    description: "Reduced night usage by 50%.",
    unlocked: false,
  },
  {
    icon: Trophy,
    title: "Community Pillar",
    description: "Shared your first win with the community.",
    unlocked: false,
  },
];

function BadgeCard({ badge }: { badge: (typeof badges)[0] }) {
  const Icon = badge.icon;
  return (
    <Card className={!badge.unlocked ? 'opacity-50' : ''}>
      <CardContent className="flex flex-col items-center text-center p-6">
        <div className={`p-4 rounded-full mb-4 ${badge.unlocked ? 'bg-accent/20' : 'bg-muted'}`}>
          <Icon className={`h-10 w-10 ${badge.unlocked ? 'text-accent' : 'text-muted-foreground'}`} />
        </div>
        <CardTitle className="text-lg">{badge.title}</CardTitle>
        <CardDescription>{badge.description}</CardDescription>
      </CardContent>
    </Card>
  );
}

export default function RewardsPage() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Your Rewards</h1>
        <p className="text-muted-foreground">
          Celebrate your progress with these achievement badges.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((badge) => (
          <BadgeCard key={badge.title} badge={badge} />
        ))}
      </div>
    </>
  );
}
