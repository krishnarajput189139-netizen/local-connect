import { IndianRupee, Package, Star, Users, TrendingUp } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/status-badge";
import { revenueSeries, artisanOrders } from "@/lib/mock-dashboard-data";
import { formatCurrency } from "@/lib/utils";

export default function ArtisanOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="This month's income" value={formatCurrency(86200)} change={{ value: "+21%", positive: true }} icon={IndianRupee} accent="primary" />
        <StatCard label="Active orders" value="14" change={{ value: "+3", positive: true }} icon={Package} accent="secondary" />
        <StatCard label="Average rating" value="4.9" icon={Star} accent="accent" />
        <StatCard label="Followers" value="2,840" change={{ value: "+64", positive: true }} icon={Users} accent="primary" />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" /> Income, last 6 months
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={[...revenueSeries]} color="#2563eb" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent orders</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {artisanOrders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-mono text-xs">{o.id}</TableCell>
                  <TableCell>{o.customer}</TableCell>
                  <TableCell className="text-muted-foreground">{o.item}</TableCell>
                  <TableCell className="font-mono">{formatCurrency(o.total)}</TableCell>
                  <TableCell>
                    <StatusBadge status={o.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
