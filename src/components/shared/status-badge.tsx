import { Badge } from "@/components/ui/badge";

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "accent" | "success" | "warning" | "danger" | "outline" }> = {
  pending_payment: { label: "Pending payment", variant: "warning" },
  confirmed: { label: "Confirmed", variant: "default" },
  processing: { label: "Processing", variant: "default" },
  shipped: { label: "Shipped", variant: "secondary" },
  out_for_delivery: { label: "Out for delivery", variant: "secondary" },
  delivered: { label: "Delivered", variant: "success" },
  cancelled: { label: "Cancelled", variant: "danger" },
  refunded: { label: "Refunded", variant: "outline" },
  returned: { label: "Returned", variant: "outline" },
  active: { label: "Active", variant: "success" },
  draft: { label: "Draft", variant: "outline" },
  out_of_stock: { label: "Out of stock", variant: "danger" },
  archived: { label: "Archived", variant: "outline" },
  pending: { label: "Pending", variant: "warning" },
  verified: { label: "Verified", variant: "success" },
  rejected: { label: "Rejected", variant: "danger" },
  suspended: { label: "Suspended", variant: "danger" },
  open: { label: "Open", variant: "warning" },
  reviewing: { label: "Reviewing", variant: "default" },
  resolved: { label: "Resolved", variant: "success" },
  dismissed: { label: "Dismissed", variant: "outline" },
};

export function StatusBadge({ status }: { status: string }) {
  const config = statusMap[status] ?? { label: status, variant: "outline" as const };
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
