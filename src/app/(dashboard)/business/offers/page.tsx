import { Plus, Percent } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { businessCoupons } from "@/lib/mock-dashboard-data";

export default function BusinessOffersPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2">
            <Percent className="h-4 w-4 text-primary" /> Coupons
          </CardTitle>
          <Button size="sm" className="gap-1.5">
            <Plus className="h-4 w-4" /> New coupon
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Usage</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {businessCoupons.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-mono font-medium">{c.code}</TableCell>
                  <TableCell>{c.type === "percentage" ? `${c.value}% off` : `₹${c.value} off`}</TableCell>
                  <TableCell className="text-muted-foreground">{c.used} / {c.limit}</TableCell>
                  <TableCell>
                    <Badge variant={c.active ? "success" : "outline"}>{c.active ? "Active" : "Expired"}</Badge>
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
