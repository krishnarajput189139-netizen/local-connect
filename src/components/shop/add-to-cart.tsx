"use client";

import * as React from "react";
import { Minus, Plus, ShoppingBag, Heart } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function AddToCart({ id, name, outOfStock }: { id: string; name: string; outOfStock?: boolean }) {
  const [qty, setQty] = React.useState(1);

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <div className="flex items-center border border-border rounded-lg h-11 w-fit">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="flex h-full w-10 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
          disabled={outOfStock}
          aria-label="Decrease quantity"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-10 text-center text-sm font-medium">{qty}</span>
        <button
          type="button"
          onClick={() => setQty((q) => Math.min(10, q + 1))}
          className="flex h-full w-10 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
          disabled={outOfStock}
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <Button
        size="lg"
        className="gap-2 flex-1 sm:flex-initial"
        disabled={outOfStock}
        onClick={() => toast.success(`Added ${qty} × ${name} to cart`, { description: "You can review it in your cart." })}
      >
        <ShoppingBag className="h-4 w-4" />
        {outOfStock ? "Out of stock" : "Add to cart"}
      </Button>

      <Button
        size="lg"
        variant="outline"
        className="gap-2"
        onClick={() => toast.success(`Saved ${name} to your wishlist`)}
      >
        <Heart className="h-4 w-4" />
        Save
      </Button>
    </div>
  );
}

export function BookServiceButton({ name }: { name: string }) {
  return (
    <Button
      size="lg"
      className="gap-2"
      onClick={() => toast.success(`Booking request sent for ${name}`, { description: "The seller will confirm your slot shortly." })}
    >
      <ShoppingBag className="h-4 w-4" />
      Book this service
    </Button>
  );
}
