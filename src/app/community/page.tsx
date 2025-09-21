import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Heart, MessageSquare, PlusCircle } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const communityPosts = [
  {
    id: 1,
    avatarSeed: "post1",
    text: "I finally broke my midnight scroll habit! The breathing exercise really helped calm my mind before bed. ✨",
    likes: 12,
    comments: 2,
  },
  {
    id: 2,
    avatarSeed: "post2",
    text: "Reduced my YouTube time by an hour today. It's tough but I'm feeling more present. Small wins!",
    likes: 25,
    comments: 5,
  },
  {
    id: 3,
    avatarSeed: "post3",
    text: "SOS Tap helped me sleep on time instead of getting lost in TikTok. Feeling grateful for this app.",
    likes: 8,
    comments: 1,
  },
];

export default function CommunityPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Community Hub</h1>
        <p className="text-muted-foreground">
          A safe, anonymous space to share your journey with others.
        </p>
      </div>

      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/user-avatar/40/40" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="w-full space-y-2">
              <Textarea placeholder="Share your progress or ask for support..." />
              <div className="flex justify-end">
                <Button>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Post
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="space-y-6">
        {communityPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={`https://picsum.photos/seed/${post.avatarSeed}/40/40`} />
                  <AvatarFallback>A</AvatarFallback>
                </Avatar>
                <p className="font-semibold text-sm text-muted-foreground">Anonymous User</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{post.text}</p>
            </CardContent>
            <CardFooter className="flex gap-4">
              <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                <Heart className="h-4 w-4" /> {post.likes}
              </Button>
              <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                <MessageSquare className="h-4 w-4" /> {post.comments}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
