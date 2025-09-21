import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { LifeBuoy, MessageSquare, Music, PlaySquare, Twitter, Zap } from "lucide-react";
import Link from 'next/link';
import { AiReflection } from "@/components/ai-reflection";
import { cn } from "@/lib/utils";

// Mock Data
const appUsageData = [
  {
    name: "Instagram",
    usage: "3h 45m",
    icon: MessageSquare,
    change: "+15%",
    changeType: "increase" as "increase" | "decrease",
  },
  {
    name: "YouTube",
    usage: "2h 10m",
    icon: PlaySquare,
    change: "-5%",
    changeType: "decrease" as "increase" | "decrease",
  },
  {
    name: "TikTok",
    usage: "1h 30m",
    icon: Music,
    change: "+20%",
    changeType: "increase" as "increase" | "decrease",
  },
  {
    name: "Twitter / X",
    usage: "0h 55m",
    icon: Twitter,
    change: "-2%",
    changeType: "decrease" as "increase" | "decrease",
  },
];

const totalUsageHours = 8.25; // Example total usage
const dopamineLevel = Math.min(Math.floor((totalUsageHours / 12) * 100), 100);

function DopamineMeter({ value }: { value: number }) {
  const getMeterColor = () => {
    if (value < 50) return "bg-primary";
    if (value < 80) return "bg-accent";
    return "bg-destructive";
  };
  const getTextColor = () => {
    if (value < 50) return "text-primary";
    if (value < 80) return "text-accent";
    return "text-destructive";
  };
  const getStatusText = () => {
    if (value < 50) return "Balanced";
    if (value < 80) return "At Risk";
    return "Overload";
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dopamine Meter</CardTitle>
        <CardDescription>Your current digital consumption level.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <div className="w-full">
            <Progress value={value} className="h-4" indicatorClassName={getMeterColor()} />
          </div>
          <div className="flex flex-col items-center min-w-[70px]">
             <div className={cn("text-xl font-bold", getTextColor())}>{getStatusText()}</div>
             <div className="text-sm text-muted-foreground">{value}%</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AppUsageCard({ app }: { app: (typeof appUsageData)[0] }) {
  const Icon = app.icon;
  return (
    <Card className="flex items-center p-4">
      <div className="p-2 bg-muted rounded-md">
        <Icon className="h-6 w-6 text-muted-foreground" />
      </div>
      <div className="ml-4 flex-grow">
        <p className="font-semibold">{app.name}</p>
        <p className="text-sm text-muted-foreground">{app.usage}</p>
      </div>
      <div className={cn(
        "text-sm font-medium",
        app.changeType === "increase" ? "text-destructive" : "text-primary"
      )}>
        {app.change}
      </div>
    </Card>
  );
}

export default function Home() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Screen Time</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8h 15m</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unlocks</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">+21% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Night Usage</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2h 5m</div>
            <p className="text-xs text-muted-foreground">+30% from last week</p>
          </CardContent>
        </Card>
        <Card className="bg-accent text-accent-foreground border-accent">
          <CardHeader className="pb-2">
            <CardTitle>SOS: Overloaded?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs mb-4">Feeling overwhelmed? Take a guided break.</p>
            <Button asChild size="sm" className="w-full bg-accent-foreground text-background hover:bg-accent-foreground/90">
              <Link href="/breaks"><LifeBuoy className="mr-2 h-4 w-4"/> Take a Break</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-5 grid gap-4 auto-rows-min">
          <DopamineMeter value={dopamineLevel} />
          <Card>
            <CardHeader>
              <CardTitle>App Usage</CardTitle>
              <CardDescription>
                Time spent on your most used applications.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {appUsageData.map((app) => (
                <AppUsageCard key={app.name} app={app} />
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <AiReflection usageData={{
            totalUsageHours,
            dopamineLevel,
            apps: appUsageData.map(app => ({name: app.name, usage: app.usage, change: app.change})),
          }} />
        </div>
      </div>
    </>
  );
}
