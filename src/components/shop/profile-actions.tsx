"use client";

import * as React from "react";
import { Heart, MessageSquare, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function FollowButton({ name }: { name: string }) {
  const [following, setFollowing] = React.useState(false);

  return (
    <Button
      variant={following ? "outline" : "default"}
      className="gap-2"
      onClick={() => {
        setFollowing((f) => !f);
        toast.success(following ? `Unfollowed ${name}` : `Now following ${name}`);
      }}
    >
      <Heart className={following ? "h-4 w-4 fill-current" : "h-4 w-4"} />
      {following ? "Following" : "Follow"}
    </Button>
  );
}

export function MessageButton({ name }: { name: string }) {
  return (
    <Button
      variant="outline"
      className="gap-2"
      onClick={() => toast.success(`Started a conversation with ${name}`, { description: "Check your messages inbox for the reply." })}
    >
      <MessageSquare className="h-4 w-4" />
      Message
    </Button>
  );
}

export function ShareButton() {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => toast.success("Link copied to clipboard")}
      aria-label="Share profile"
    >
      <Share2 className="h-4 w-4" />
    </Button>
  );
}
