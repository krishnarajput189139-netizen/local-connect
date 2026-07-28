import { Plus, MapPin, Users, CalendarDays } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { businessEvents } from "@/lib/mock-dashboard-data";

export default function BusinessEventsPage() {
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button className="gap-1.5">
          <Plus className="h-4 w-4" /> Create event
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {businessEvents.map((ev) => (
          <Card key={ev.id}>
            <CardContent className="p-5">
              <div className="h-28 rounded-lg bg-gradient-to-br from-accent-400 to-primary-400 mb-4" />
              <p className="font-semibold text-sm">{ev.title}</p>
              <div className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                <p className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" /> {ev.date}</p>
                <p className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {ev.location}</p>
                <p className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {ev.attendees} interested</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
