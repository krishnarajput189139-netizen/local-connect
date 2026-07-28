import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { ProductCard, ServiceCard, ArtisanCard, BusinessCard } from "@/components/shop/listing-card";
import { searchCatalog } from "@/lib/catalog";

export default async function SearchResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = searchCatalog(q);

  const products = results.filter((r) => r.kind === "product").map((r) => r.item);
  const services = results.filter((r) => r.kind === "service").map((r) => r.item);
  const artisans = results.filter((r) => r.kind === "artisan").map((r) => r.item);
  const businesses = results.filter((r) => r.kind === "business").map((r) => r.item);

  return (
    <div className="container py-8 sm:py-10">
      <Breadcrumbs items={[{ label: "Search" }]} />

      <form action="/search" className="mt-4 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            name="q"
            defaultValue={q}
            placeholder="Search artisans, products, services..."
            className="h-12 pl-10 pr-24"
          />
          <Button type="submit" size="sm" className="absolute right-1.5 top-1.5 h-9">
            Search
          </Button>
        </div>
      </form>

      <div className="mt-6">
        {q ? (
          <p className="text-muted-foreground text-sm">
            {results.length} {results.length === 1 ? "result" : "results"} for <span className="font-medium text-foreground">&ldquo;{q}&rdquo;</span>
          </p>
        ) : (
          <p className="text-muted-foreground text-sm">Type something above to search Local Connect.</p>
        )}
      </div>

      {q && results.length === 0 && (
        <div className="mt-16 text-center">
          <p className="text-lg font-medium">No results for &ldquo;{q}&rdquo;</p>
          <p className="mt-1.5 text-muted-foreground text-sm">Try a different keyword, or browse categories instead.</p>
          <Link href="/categories" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
            Browse categories
          </Link>
        </div>
      )}

      <div className="mt-8 space-y-12">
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
    </div>
  );
}
