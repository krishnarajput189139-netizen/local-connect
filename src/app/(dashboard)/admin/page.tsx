import { Users, Store, ShoppingBag, IndianRupee, ShieldAlert } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { revenueSeries, adminStats, adminPendingVerifications, adminRecentUsers } from "@/lib/mock-dashboard-data";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total users" value={formatNumber(adminStats.totalUsers)} change={{ value: "+4.2%", positive: true }} icon={Users} accent="primary" />
        <StatCard label="Verified sellers" value={formatNumber(adminStats.totalSellers)} change={{ value: "+2.1%", positive: true }} icon={Store} accent="secondary" />
        <StatCard label="Total orders" value={formatNumber(adminStats.totalOrders)} icon={ShoppingBag} accent="accent" />
        <StatCard label="Platform GMV" value={formatCurrency(adminStats.gmv)} change={{ value: "+15%", positive: true }} icon={IndianRupee} accent="primary" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Platform GMV, last 6 months</CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={revenueSeries.map((d) => ({ ...d, value: d.value * 40 }))} color="#2563eb" />
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-warning" /> Pending verifications
            </CardTitle>
            <Badge variant="warning">{adminPendingVerifications.length} pending</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {adminPendingVerifications.map((v) => (
              <div key={v.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-medium">{v.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{v.type} · {v.docType}</p>
                </div>
                <span className="text-xs text-muted-foreground">{v.submitted}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recently joined</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>City</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {adminRecentUsers.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell className="capitalize text-muted-foreground">{u.role}</TableCell>
                    <TableCell className="text-muted-foreground">{u.city}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
