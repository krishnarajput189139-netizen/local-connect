"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/shared/rating";
import { trendingProducts } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export function TrendingProducts() {
  return (
    <section className="py-20 sm:py-24 bg-muted/30 border-y border-border">
      <div className="container">
        <div className="flex items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight flex items-center gap-2">
              Trending products <Sparkles className="h-5 w-5 text-accent" />
            </h2>
            <p className="mt-2 text-muted-foreground">Picked by our AI based on what's popular in your city.</p>
          </div>
          <Button variant="ghost" className="hidden sm:inline-flex gap-1.5" asChild>
            <Link href="/explore?sort=trending">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
          {trendingProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="xl:col-span-2 sm:col-span-1"
            >
              <Link
                href={`/product/${product.id}`}
                className="group block rounded-2xl border border-border bg-card overflow-hidden transition-all hover:shadow-elevated hover:-translate-y-1"
              >
                <div className={`relative h-40 bg-gradient-to-br ${product.gradient}`}>
                  <button
                    aria-label="Add to wishlist"
                    onClick={(e) => e.preventDefault()}
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 hover:text-accent transition-colors"
                  >
                    <Heart className="h-4 w-4" />
                  </button>
                  {product.originalPrice && (
                    <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-accent-700">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% off
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-sm leading-snug line-clamp-2 h-10">{product.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">by {product.seller}</p>
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-semibold text-sm">{formatCurrency(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-muted-foreground line-through">
                          {formatCurrency(product.originalPrice)}
                        </span>
                      )}
                    </div>
                    <Rating value={product.rating} size="sm" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
