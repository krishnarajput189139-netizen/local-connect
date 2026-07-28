import Link from "next/link";
import * as Icons from "lucide-react";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { categories } from "@/config/site";
import { cn, formatNumber } from "@/lib/utils";

const colorMap: Record<string, string> = {
  primary: "bg-primary-50 text-primary-600 group-hover:bg-primary-100",
  secondary: "bg-secondary-50 text-secondary-600 group-hover:bg-secondary-100",
  accent: "bg-accent-50 text-accent-600 group-hover:bg-accent-100",
};

export default function CategoriesPage() {
  return (
    <div className="container py-8 sm:py-10">
      <Breadcrumbs items={[{ label: "Categories" }]} />

      <div className="mt-4 max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Browse by category</h1>
        <p className="mt-2 text-muted-foreground">
          From handloom textiles to home repairs — find local artisans, businesses, products, and services
          organised by what you need.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Sparkles;
          return (
            <Link
              key={cat.slug}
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
          );
        })}
      </div>
    </div>
  );
}
