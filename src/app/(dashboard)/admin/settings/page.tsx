import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function AdminSettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Commission rates</CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="artisanRate">Default artisan commission (%)</Label>
            <Input id="artisanRate" type="number" defaultValue={8} step="0.5" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="businessRate">Default business commission (%)</Label>
            <Input id="businessRate" type="number" defaultValue={6} step="0.5" />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <Button>Save rates</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Platform</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="supportEmail">Support email</Label>
            <Input id="supportEmail" type="email" defaultValue="support@localconnect.in" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="featuredLimit">Featured categories limit</Label>
            <Input id="featuredLimit" type="number" defaultValue={12} />
          </div>
          <Separator />
          <div className="flex justify-end">
            <Button>Save settings</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
