import { Bell, Package, MessageSquare, Tag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { customerNotifications } from "@/lib/mock-dashboard-data";
import { cn } from "@/lib/utils";

const iconMap: Record<string, typeof Bell> = {
  order_update: Package,
  message: MessageSquare,
  promotion: Tag,
};

export default function CustomerNotificationsPage() {
  return (
    <Card className="divide-y divide-border">
      {customerNotifications.map((n) => {
        const Icon = iconMap[n.kind] ?? Bell;
        return (
          <div key={n.id} className="flex items-start gap-4 p-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-600 shrink-0">
              <Icon className="h-4 w-4" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{n.title}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{n.body}</p>
            </div>
            <span className="text-xs text-muted-foreground shrink-0">{n.time}</span>
          </div>
        );
      })}
    </Card>
  );
}
