import Link from "next/link";
import { Package, Heart, MessageSquare, IndianRupee, ArrowRight } from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/status-badge";
import { customerOrders, customerWishlist } from "@/lib/mock-dashboard-data";
import { formatCurrency } from "@/lib/utils";

export default function CustomerOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Active orders" value="3" icon={Package} accent="primary" />
        <StatCard label="Wishlist items" value={String(customerWishlist.length)} icon={Heart} accent="accent" />
        <StatCard label="Unread messages" value="2" icon={MessageSquare} accent="secondary" />
        <StatCard label="Total spent" value={formatCurrency(13897)} icon={IndianRupee} accent="primary" />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>Recent orders</CardTitle>
          <Button variant="ghost" size="sm" className="gap-1" asChild>
            <Link href="/customer/orders">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Seller</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customerOrders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell>
                    <p className="font-medium">{o.item}</p>
                    <p className="text-xs text-muted-foreground">{o.id}</p>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{o.seller}</TableCell>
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

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle>From your wishlist</CardTitle>
          <Button variant="ghost" size="sm" className="gap-1" asChild>
            <Link href="/customer/wishlist">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-3 gap-4">
          {customerWishlist.map((item) => (
            <Link
              key={item.id}
              href={`/product/${item.id}`}
              className="rounded-xl border border-border overflow-hidden hover:shadow-elevated transition-shadow"
            >
              <div className={`h-24 bg-gradient-to-br ${item.gradient}`} />
              <div className="p-3">
                <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.seller}</p>
                <p className="text-sm font-semibold mt-1.5">{formatCurrency(item.price)}</p>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
