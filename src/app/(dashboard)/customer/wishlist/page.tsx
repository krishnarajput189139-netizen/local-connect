import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { customerWishlist } from "@/lib/mock-dashboard-data";
import { formatCurrency } from "@/lib/utils";

export default function CustomerWishlistPage() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {customerWishlist.map((item) => (
        <Card key={item.id} className="overflow-hidden">
          <div className={`h-32 bg-gradient-to-br ${item.gradient} relative`}>
            <button className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-accent">
              <Heart className="h-4 w-4 fill-accent" />
            </button>
          </div>
          <div className="p-4">
            <Link href={`/product/${item.id}`} className="font-medium text-sm hover:underline">
              {item.name}
            </Link>
            <p className="text-xs text-muted-foreground mt-0.5">{item.seller}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="font-semibold">{formatCurrency(item.price)}</span>
              <Button size="sm" className="gap-1.5">
                <ShoppingCart className="h-3.5 w-3.5" /> Add to cart
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
