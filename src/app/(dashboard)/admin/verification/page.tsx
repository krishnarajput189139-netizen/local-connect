import { FileText, Check, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { adminPendingVerifications } from "@/lib/mock-dashboard-data";

export default function AdminVerificationPage() {
  return (
    <div className="space-y-4">
      {adminPendingVerifications.map((v) => (
        <Card key={v.id}>
          <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-50 text-primary-600 shrink-0">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-sm">{v.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                  {v.type} application · {v.docType} submitted
                </p>
                <Badge variant="warning" className="mt-2">Submitted {v.submitted}</Badge>
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Button variant="outline" size="sm">View document</Button>
              <Button size="sm" variant="destructive" className="gap-1.5">
                <X className="h-3.5 w-3.5" /> Reject
              </Button>
              <Button size="sm" className="gap-1.5 bg-success hover:bg-success/90 text-success-foreground">
                <Check className="h-3.5 w-3.5" /> Approve
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
