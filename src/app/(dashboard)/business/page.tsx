import { IndianRupee, Store, Star, TrendingUp, CalendarDays } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { revenueSeries, businessEvents } from "@/lib/mock-dashboard-data";
import { formatCurrency } from "@/lib/utils";

export default function BusinessOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="This month's revenue" value={formatCurrency(142800)} change={{ value: "+18%", positive: true }} icon={IndianRupee} accent="primary" />
        <StatCard label="Active listings" value="24" icon={Store} accent="secondary" />
        <StatCard label="Average rating" value="4.6" icon={Star} accent="accent" />
        <StatCard label="Upcoming events" value={String(businessEvents.length)} icon={CalendarDays} accent="primary" />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" /> Revenue, last 6 months
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={[...revenueSeries]} color="#f97316" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming events</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {businessEvents.map((ev) => (
            <div key={ev.id} className="flex items-center justify-between rounded-lg border border-border p-3">
              <div>
                <p className="text-sm font-medium">{ev.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{ev.location} · {ev.date}</p>
              </div>
              <span className="text-xs font-medium text-secondary-600">{ev.attendees} interested</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
