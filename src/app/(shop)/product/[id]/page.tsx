import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Truck, ShieldCheck, RotateCcw, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { ProductCard } from "@/components/shop/listing-card";
import { AddToCart } from "@/components/shop/add-to-cart";
import { Rating } from "@/components/shared/rating";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getProductById, productCatalog, artisanProfiles, businessProfiles, sampleReviews, getCategoryBySlug } from "@/lib/catalog";
import { formatCurrency, initials } from "@/lib/utils";

export function generateStaticParams() {
  return productCatalog.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  return { title: product ? product.name : "Product not found" };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const seller =
    product.sellerType === "artisan" ? artisanProfiles[product.sellerSlug] : businessProfiles[product.sellerSlug];
  const sellerHref = product.sellerType === "artisan" ? `/artisan/${product.sellerSlug}` : `/business/${product.sellerSlug}`;
  const category = getCategoryBySlug(product.categorySlug);
  const related = productCatalog.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  return (
    <div className="container py-8 sm:py-10">
      <Breadcrumbs
        items={[
          { label: "Explore", href: "/explore" },
          ...(category ? [{ label: category.name, href: `/categories/${category.slug}` }] : []),
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid lg:grid-cols-2 gap-10">
        <div>
          <div className={`aspect-square rounded-2xl bg-gradient-to-br ${product.gradient}`} />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {["opacity-70", "opacity-60", "opacity-50", "opacity-40"].map((opacity) => (
              <div key={opacity} className={`aspect-square rounded-lg bg-gradient-to-br ${product.gradient} ${opacity}`} />
            ))}
          </div>
        </div>

        <div>
          {product.stock === 0 && <Badge variant="danger" className="mb-3">Out of stock</Badge>}
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{product.name}</h1>

          <Link href={sellerHref} className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            by <span className="font-medium text-foreground">{product.sellerName}</span>
          </Link>

          <div className="mt-3 flex items-center gap-3">
            <Rating value={product.rating} count={product.reviews} size="md" />
            {category && (
              <Link href={`/categories/${category.slug}`} className="text-xs text-muted-foreground hover:text-foreground border-l border-border pl-3">
                {category.name}
              </Link>
            )}
          </div>

          <div className="mt-5 flex items-baseline gap-2.5">
            <span className="text-3xl font-semibold tracking-tight">{formatCurrency(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-base text-muted-foreground line-through">{formatCurrency(product.originalPrice)}</span>
                <Badge variant="accent">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</Badge>
              </>
            )}
          </div>

          <p className="mt-5 text-sm text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-6">
            <AddToCart id={product.id} name={product.name} outOfStock={product.stock === 0} />
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start gap-2.5">
              <Truck className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Fast local delivery</p>
                <p className="text-muted-foreground text-xs mt-0.5">Usually ships in 2–4 days</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Buyer protection</p>
                <p className="text-muted-foreground text-xs mt-0.5">Secure payments via Local Connect</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Easy returns</p>
                <p className="text-muted-foreground text-xs mt-0.5">7-day return window</p>
              </div>
            </div>
          </div>

          {seller && "location" in seller && (
            <Link
              href={sellerHref}
              className="mt-8 flex items-center gap-3 rounded-xl border border-border p-4 hover:shadow-soft transition-shadow"
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white text-sm font-semibold bg-gradient-to-br ${seller.gradient}`}>
                {initials(seller.name)}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{seller.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" /> {seller.location}
                </p>
              </div>
              <span className="text-xs font-medium text-primary shrink-0">View profile</span>
            </Link>
          )}
        </div>
      </div>

      <Separator className="my-12" />

      <section>
        <h2 className="text-lg font-semibold mb-5">Customer reviews</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {sampleReviews.map((r) => (
            <div key={r.id} className="rounded-xl border border-border p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{r.name}</p>
                <Rating value={r.rating} size="sm" />
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{r.comment}</p>
            </div>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-lg font-semibold mb-5">You may also like</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
