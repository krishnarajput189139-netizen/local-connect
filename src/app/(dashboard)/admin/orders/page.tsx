import { Card, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/status-badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { customerOrders, artisanOrders } from "@/lib/mock-dashboard-data";
import { formatCurrency } from "@/lib/utils";

const allOrders = [
  ...customerOrders.map((o) => ({ id: o.id, party: o.seller, item: o.item, total: o.total, status: o.status })),
  ...artisanOrders.map((o) => ({ id: o.id, party: o.customer, item: o.item, total: o.total, status: o.status })),
];

export default function AdminOrdersPage() {
  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search order number..." className="pl-9" />
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Party</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allOrders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-mono text-xs">{o.id}</TableCell>
                  <TableCell className="text-muted-foreground">{o.item}</TableCell>
                  <TableCell>{o.party}</TableCell>
                  <TableCell className="font-mono">{formatCurrency(o.total)}</TableCell>
                  <TableCell><StatusBadge status={o.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
