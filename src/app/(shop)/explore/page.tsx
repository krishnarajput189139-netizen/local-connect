import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { ProductCard, ServiceCard, ArtisanCard, BusinessCard } from "@/components/shop/listing-card";
import {
  productCatalog,
  serviceCatalog,
  artisanProfiles,
  businessProfiles,
} from "@/lib/catalog";
import { categories } from "@/config/site";

type ExploreType = "all" | "products" | "services" | "artisans" | "businesses";

const typeTabs: { value: ExploreType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "artisans", label: "Artisans" },
  { value: "businesses", label: "Businesses" },
  { value: "products", label: "Products" },
  { value: "services", label: "Services" },
];

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string; sort?: string; view?: string }>;
}) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const type: ExploreType = (["all", "products", "services", "artisans", "businesses"].includes(params.type ?? "")
    ? (params.type as ExploreType)
    : "all");
  const sort = params.sort ?? "relevance";

  let products = [...productCatalog];
  let services = [...serviceCatalog];
  let artisans = Object.values(artisanProfiles);
  let businesses = Object.values(businessProfiles);

  if (query) {
    products = products.filter((p) => p.name.toLowerCase().includes(query) || p.sellerName.toLowerCase().includes(query));
    services = services.filter((s) => s.name.toLowerCase().includes(query) || s.sellerName.toLowerCase().includes(query));
    artisans = artisans.filter((a) => a.name.toLowerCase().includes(query) || a.craft.toLowerCase().includes(query));
    businesses = businesses.filter((b) => b.name.toLowerCase().includes(query) || b.category.toLowerCase().includes(query));
  }

  if (sort === "trending" || sort === "price-low" || sort === "price-high") {
    products = [...products].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      return b.rating - a.rating;
    });
  }

  const showProducts = type === "all" || type === "products";
  const showServices = type === "all" || type === "services";
  const showArtisans = type === "all" || type === "artisans";
  const showBusinesses = type === "all" || type === "businesses";

  const totalCount =
    (showProducts ? products.length : 0) +
    (showServices ? services.length : 0) +
    (showArtisans ? artisans.length : 0) +
    (showBusinesses ? businesses.length : 0);

  return (
    <div className="container py-8 sm:py-10">
      <Breadcrumbs items={[{ label: "Explore" }]} />

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {query ? `Results for "${params.q}"` : "Explore Local Connect"}
          </h1>
          <p className="mt-1.5 text-muted-foreground text-sm">
            {totalCount} {totalCount === 1 ? "listing" : "listings"} found
          </p>
        </div>

        <form action="/explore" className="flex items-center gap-2">
          <input type="hidden" name="q" value={params.q ?? ""} />
          <input type="hidden" name="type" value={type} />
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground border border-border rounded-lg px-3 py-2 bg-card">
            <SlidersHorizontal className="h-4 w-4" />
            <select name="sort" defaultValue={sort} className="bg-transparent outline-none">
              <option value="relevance">Relevance</option>
              <option value="trending">Highest rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
          <button type="submit" className="hidden">Apply</button>
        </form>
      </div>

      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
        {typeTabs.map((tab) => (
          <Link
            key={tab.value}
            href={`/explore?${new URLSearchParams({
              ...(params.q ? { q: params.q } : {}),
              ...(tab.value !== "all" ? { type: tab.value } : {}),
              ...(sort !== "relevance" ? { sort } : {}),
            }).toString()}`}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border transition-colors ${
              type === tab.value
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.slice(0, 8).map((cat) => (
          <Link key={cat.slug} href={`/categories/${cat.slug}`}>
            <Badge variant="outline" className="hover:bg-muted cursor-pointer">
              {cat.name}
            </Badge>
          </Link>
        ))}
      </div>

      {totalCount === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-lg font-medium">No listings match your search</p>
          <p className="mt-1.5 text-muted-foreground text-sm">Try a different keyword or browse by category instead.</p>
          <Link href="/categories" className="mt-4 inline-block text-sm font-medium text-primary hover:underline">
            Browse categories
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {showArtisans && artisans.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Artisans</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {artisans.map((a) => (
                  <ArtisanCard key={a.slug} artisan={a} />
                ))}
              </div>
            </section>
          )}

          {showBusinesses && businesses.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Businesses</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {businesses.map((b) => (
                  <BusinessCard key={b.slug} business={b} />
                ))}
              </div>
            </section>
          )}

          {showProducts && products.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold mb-4">Products</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          )}

          {showServices && services.length > 0 && (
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
