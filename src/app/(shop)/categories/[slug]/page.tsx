import Link from "next/link";
import { notFound } from "next/navigation";
import * as Icons from "lucide-react";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { ProductCard, ServiceCard, ArtisanCard, BusinessCard } from "@/components/shop/listing-card";
import { getCategoryBySlug, getCategoryListings } from "@/lib/catalog";
import { categories } from "@/config/site";
import { formatNumber } from "@/lib/utils";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function CategoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const { artisans, businesses, products, services } = getCategoryListings(slug);
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[category.icon] ?? Icons.Sparkles;
  const total = artisans.length + businesses.length + products.length + services.length;

  return (
    <div className="container py-8 sm:py-10">
      <Breadcrumbs items={[{ label: "Categories", href: "/categories" }, { label: category.name }]} />

      <div className="mt-4 flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 shrink-0">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{category.name}</h1>
          <p className="text-sm text-muted-foreground mt-1">{formatNumber(category.count)} listings on Local Connect</p>
        </div>
      </div>

      {total === 0 ? (
        <div className="mt-14 text-center rounded-2xl border border-dashed border-border py-16">
          <p className="text-lg font-medium">No live listings in this category yet</p>
          <p className="mt-1.5 text-muted-foreground text-sm max-w-md mx-auto">
            New artisans and businesses join every day — check back soon, or explore other categories in the meantime.
          </p>
          <Link href="/categories" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
            Browse other categories
          </Link>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {artisans.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Artisans</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {artisans.map((a) => (
                  <ArtisanCard key={a.slug} artisan={a} />
                ))}
              </div>
            </section>
          )}

          {businesses.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Businesses</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {businesses.map((b) => (
                  <BusinessCard key={b.slug} business={b} />
                ))}
              </div>
            </section>
          )}

          {products.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Products</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}

          {services.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Services</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {services.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
