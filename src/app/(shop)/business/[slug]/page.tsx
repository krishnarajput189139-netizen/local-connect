import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin, Navigation } from "lucide-react";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { ProductCard, ServiceCard } from "@/components/shop/listing-card";
import { FollowButton, MessageButton, ShareButton } from "@/components/shop/profile-actions";
import { Rating } from "@/components/shared/rating";
import { Badge } from "@/components/ui/badge";
import { businessProfiles, productCatalog, serviceCatalog, sampleReviews } from "@/lib/catalog";
import { initials } from "@/lib/utils";

export function generateStaticParams() {
  return Object.keys(businessProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const business = businessProfiles[slug];
  return { title: business ? `${business.name} — ${business.category}` : "Business not found" };
}

export default async function BusinessProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const business = businessProfiles[slug];
  if (!business) notFound();

  const products = productCatalog.filter((p) => p.sellerSlug === slug && p.sellerType === "business");
  const services = serviceCatalog.filter((s) => s.sellerSlug === slug);

  return (
    <div>
      <div className={`h-48 sm:h-64 bg-gradient-to-br ${business.gradient} relative flex items-end p-6`}>
        <Badge className="border-0 bg-white/90 text-slate-800 gap-1.5">
          <Navigation className="h-3.5 w-3.5" /> {business.distanceKm} km away
        </Badge>
      </div>

      <div className="container -mt-14 sm:-mt-16">
        <Breadcrumbs items={[{ label: "Explore", href: "/explore" }, { label: business.name }]} />

        <div className="mt-4 flex flex-col sm:flex-row sm:items-end gap-5">
          <span className={`flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border-4 border-background text-white text-2xl font-semibold bg-gradient-to-br ${business.gradient} shadow-elevated`}>
            {initials(business.name)}
          </span>

          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{business.name}</h1>
            <p className="text-muted-foreground mt-1">{business.category}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {business.location}</span>
              <Rating value={business.rating} count={business.reviews} />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <FollowButton name={business.name} />
            <MessageButton name={business.name} />
            <ShareButton />
          </div>
        </div>

        <div className="mt-10 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-lg font-semibold mb-3">About {business.name}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{business.description}</p>
            </section>

            {products.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold mb-4">Products</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </section>
            )}

            {services.length > 0 && (
              <section>
                <h2 className="text-lg font-semibold mb-4">Services</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {services.map((s) => (
                    <ServiceCard key={s.id} service={s} />
                  ))}
                </div>
              </section>
            )}

            {products.length === 0 && services.length === 0 && (
              <p className="text-sm text-muted-foreground">No listings published yet.</p>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-border p-5">
              <h3 className="font-semibold text-sm">Reviews</h3>
              <div className="mt-4 space-y-4">
                {sampleReviews.slice(0, 3).map((r) => (
                  <div key={r.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{r.name}</p>
                      <Rating value={r.rating} size="sm" />
                    </div>
                    <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{r.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
