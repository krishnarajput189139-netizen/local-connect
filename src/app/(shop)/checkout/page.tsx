import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { CheckoutForm } from "@/components/shop/checkout-form";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";

const checkoutItems = [
  { id: "p1", name: "Handwoven Banarasi Silk Saree", seller: "Meera Devi", price: 8499, qty: 1, gradient: "from-primary-500 to-secondary-400" },
  { id: "p2", name: "Blue Pottery Dinner Set (12 pc)", seller: "Arjun Prajapati", price: 3299, qty: 1, gradient: "from-accent-400 to-primary-400" },
  { id: "p5", name: "Organic Kashmiri Saffron (5g)", seller: "Spice Route Traders", price: 649, qty: 2, gradient: "from-accent-500 to-warning" },
];

export default function CheckoutPage() {
  const subtotal = checkoutItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 99;
  const total = subtotal + shipping;

  return (
    <div className="container py-8 sm:py-10">
      <Breadcrumbs items={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]} />

      <h1 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight">Checkout</h1>

      <div className="mt-8 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <CheckoutForm />
        </div>

        <div className="rounded-2xl border border-border p-5 h-fit space-y-4">
          <h2 className="font-semibold">Order summary</h2>

          <div className="space-y-3">
            {checkoutItems.map((item) => (
              <div key={item.id} className="flex gap-3">
                <div className={`h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br ${item.gradient}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Qty {item.qty} · {item.seller}</p>
                </div>
                <span className="text-sm font-medium shrink-0">{formatCurrency(item.price * item.qty)}</span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{formatCurrency(shipping)}</span>
            </div>
          </div>

          <Separator />

          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
