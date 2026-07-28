import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { Eye, ShoppingBag, Percent, RotateCcw } from "lucide-react";
import { revenueSeries } from "@/lib/mock-dashboard-data";

export default function BusinessAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Store views" value="28,340" change={{ value: "+11%", positive: true }} icon={Eye} accent="primary" />
        <StatCard label="Conversion rate" value="4.1%" change={{ value: "+0.4%", positive: true }} icon={Percent} accent="secondary" />
        <StatCard label="Orders this month" value="412" change={{ value: "+9%", positive: true }} icon={ShoppingBag} accent="accent" />
        <StatCard label="Repeat customer rate" value="38%" icon={RotateCcw} accent="primary" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue trend</CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={[...revenueSeries]} color="#f97316" />
        </CardContent>
      </Card>
    </div>
  );
}
