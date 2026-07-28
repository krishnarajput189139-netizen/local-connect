"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, MapPin, CreditCard, Wallet, Banknote } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const paymentOptions = [
  { value: "upi", label: "UPI", icon: Wallet },
  { value: "card", label: "Card", icon: CreditCard },
  { value: "cod", label: "Cash on delivery", icon: Banknote },
] as const;

export function CheckoutForm() {
  const router = useRouter();
  const [payment, setPayment] = React.useState<(typeof paymentOptions)[number]["value"]>("upi");
  const [placing, setPlacing] = React.useState(false);

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 900));
    setPlacing(false);
    toast.success("Order placed successfully!", { description: "You can track it from your orders page." });
    router.push("/customer/orders");
  }

  return (
    <form onSubmit={handlePlaceOrder} className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center gap-2 space-y-0">
          <MapPin className="h-4.5 w-4.5 text-primary" />
          <CardTitle className="text-base">Delivery address</CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" placeholder="Ananya Sharma" required />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="address">Address</Label>
            <Textarea id="address" rows={3} placeholder="House no., street, landmark" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="city">City</Label>
            <Input id="city" defaultValue="Kanpur" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pincode">Pincode</Label>
            <Input id="pincode" placeholder="208001" required />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input id="phone" type="tel" placeholder="98765 43210" required />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Payment method</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-3">
          {paymentOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setPayment(opt.value)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border p-4 text-sm font-medium transition-colors",
                payment === opt.value
                  ? "border-primary bg-primary-50 text-primary-700"
                  : "border-border text-muted-foreground hover:bg-muted"
              )}
            >
              <opt.icon className="h-5 w-5" />
              {opt.label}
            </button>
          ))}
        </CardContent>
      </Card>

      <Button type="submit" size="lg" className="w-full" disabled={placing}>
        {placing && <Loader2 className="h-4 w-4 animate-spin" />}
        Place order
      </Button>
    </form>
  );
}
