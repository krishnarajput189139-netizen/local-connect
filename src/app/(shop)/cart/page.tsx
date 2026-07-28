"use client";

import * as React from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";

interface CartLine {
  id: string;
  name: string;
  seller: string;
  price: number;
  gradient: string;
  qty: number;
}

const initialCart: CartLine[] = [
  { id: "p1", name: "Handwoven Banarasi Silk Saree", seller: "Meera Devi", price: 8499, gradient: "from-primary-500 to-secondary-400", qty: 1 },
  { id: "p2", name: "Blue Pottery Dinner Set (12 pc)", seller: "Arjun Prajapati", price: 3299, gradient: "from-accent-400 to-primary-400", qty: 1 },
  { id: "p5", name: "Organic Kashmiri Saffron (5g)", seller: "Spice Route Traders", price: 649, gradient: "from-accent-500 to-warning", qty: 2 },
];

export default function CartPage() {
  const [items, setItems] = React.useState<CartLine[]>(initialCart);
  const [promo, setPromo] = React.useState("");

  function updateQty(id: string, delta: number) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, Math.min(10, item.qty + delta)) } : item))
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = items.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <div className="container py-8 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Your cart</h1>
      <p className="mt-1.5 text-muted-foreground text-sm">
        {items.length} {items.length === 1 ? "item" : "items"} from {new Set(items.map((i) => i.seller)).size} sellers
      </p>

      {items.length === 0 ? (
        <div className="mt-16 text-center">
          <ShoppingBag className="h-10 w-10 mx-auto text-muted-foreground" />
          <p className="mt-4 text-lg font-medium">Your cart is empty</p>
          <p className="mt-1.5 text-muted-foreground text-sm">Explore local artisans and businesses to find something you'll love.</p>
          <Button className="mt-5" asChild>
            <Link href="/explore">Start exploring</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 rounded-xl border border-border p-4">
                <Link href={`/product/${item.id}`} className={`h-20 w-20 shrink-0 rounded-lg bg-gradient-to-br ${item.gradient}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/product/${item.id}`} className="text-sm font-medium hover:underline line-clamp-1">
                        {item.name}
                      </Link>
                      <p className="text-xs text-muted-foreground mt-0.5">Sold by {item.seller}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                      className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-border rounded-lg h-9">
                      <button onClick={() => updateQty(item.id, -1)} className="flex h-full w-8 items-center justify-center text-muted-foreground hover:text-foreground" aria-label="Decrease quantity">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="flex h-full w-8 items-center justify-center text-muted-foreground hover:text-foreground" aria-label="Increase quantity">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="font-semibold text-sm">{formatCurrency(item.price * item.qty)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border p-5 h-fit space-y-4">
            <h2 className="font-semibold">Order summary</h2>

            <div className="flex gap-2">
              <Input placeholder="Promo code" value={promo} onChange={(e) => setPromo(e.target.value)} />
              <Button variant="outline">Apply</Button>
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

            <Button size="lg" className="w-full gap-2" asChild>
              <Link href="/checkout">
                Proceed to checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
