"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { categories } from "@/config/site";
import { cn, formatNumber } from "@/lib/utils";

const colorMap: Record<string, string> = {
  primary: "bg-primary-50 text-primary-600 group-hover:bg-primary-100",
  secondary: "bg-secondary-50 text-secondary-600 group-hover:bg-secondary-100",
  accent: "bg-accent-50 text-accent-600 group-hover:bg-accent-100",
};

export function CategoryGrid() {
  return (
    <section className="py-20 sm:py-24 border-t border-border">
      <div className="container">
        <div className="flex items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Popular categories</h2>
            <p className="mt-2 text-muted-foreground">Browse crafts and services by what you're looking for.</p>
          </div>
          <Link href="/categories" className="hidden sm:inline-flex text-sm font-medium text-primary hover:underline shrink-0">
            View all categories
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => {
            const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Sparkles;
            return (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
              >
                <Link
                  href={`/categories/${cat.slug}`}
                  className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-all hover:shadow-elevated hover:-translate-y-0.5"
                >
                  <span className={cn("flex h-11 w-11 items-center justify-center rounded-lg transition-colors", colorMap[cat.color])}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-sm leading-tight">{cat.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{formatNumber(cat.count)} listings</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
