import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { artisanFollowers } from "@/lib/mock-dashboard-data";
import { initials } from "@/lib/utils";

export default function ArtisanFollowersPage() {
  return (
    <Card className="divide-y divide-border">
      {artisanFollowers.map((f) => (
        <div key={f.id} className="flex items-center gap-4 p-4">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="text-xs">{initials(f.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm font-medium">{f.name}</p>
            <p className="text-xs text-muted-foreground">{f.city}</p>
          </div>
          <span className="text-xs text-muted-foreground">Following since {f.since}</span>
        </div>
      ))}
    </Card>
  );
}
