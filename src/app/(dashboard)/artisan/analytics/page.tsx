import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { Eye, ShoppingBag, Percent, Star } from "lucide-react";
import { revenueSeries } from "@/lib/mock-dashboard-data";

const topProducts = [
  { name: "Handwoven Banarasi Silk Saree", views: 4820, conversion: 3.2 },
  { name: "Hand-Block Printed Cotton Kurta", views: 3110, conversion: 2.8 },
  { name: "Zari Border Dupatta", views: 2240, conversion: 4.1 },
];

export default function ArtisanAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Profile views" value="12,480" change={{ value: "+8%", positive: true }} icon={Eye} accent="primary" />
        <StatCard label="Conversion rate" value="3.4%" change={{ value: "+0.6%", positive: true }} icon={Percent} accent="secondary" />
        <StatCard label="Repeat buyers" value="186" change={{ value: "+12", positive: true }} icon={ShoppingBag} accent="accent" />
        <StatCard label="Rating trend" value="4.9" icon={Star} accent="primary" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue trend</CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={[...revenueSeries]} color="#0d9488" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top performing products</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {topProducts.map((p) => (
            <div key={p.name} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.views.toLocaleString("en-IN")} views</p>
              </div>
              <span className="text-sm font-mono text-secondary-600">{p.conversion}% conv.</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
