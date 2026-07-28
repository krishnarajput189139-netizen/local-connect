import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin, BadgeCheck, Award } from "lucide-react";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { ProductCard } from "@/components/shop/listing-card";
import { FollowButton, MessageButton, ShareButton } from "@/components/shop/profile-actions";
import { Rating } from "@/components/shared/rating";
import { artisanProfiles, productCatalog, sampleReviews } from "@/lib/catalog";
import { formatNumber, initials } from "@/lib/utils";

export function generateStaticParams() {
  return Object.keys(artisanProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const artisan = artisanProfiles[slug];
  return { title: artisan ? `${artisan.name} — ${artisan.craft}` : "Artisan not found" };
}

export default async function ArtisanProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artisan = artisanProfiles[slug];
  if (!artisan) notFound();

  const products = productCatalog.filter((p) => p.sellerSlug === slug && p.sellerType === "artisan");

  return (
    <div>
      <div className={`h-48 sm:h-64 bg-gradient-to-br ${artisan.gradient}`} />

      <div className="container -mt-14 sm:-mt-16">
        <Breadcrumbs items={[{ label: "Explore", href: "/explore" }, { label: artisan.name }]} />

        <div className="mt-4 flex flex-col sm:flex-row sm:items-end gap-5">
          <span className={`flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border-4 border-background text-white text-2xl font-semibold bg-gradient-to-br ${artisan.gradient} shadow-elevated`}>
            {initials(artisan.name)}
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{artisan.name}</h1>
              {artisan.verified && <BadgeCheck className="h-5 w-5 text-primary fill-primary-100" />}
            </div>
            <p className="text-muted-foreground mt-1">{artisan.craft}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {artisan.location}</span>
              <span className="flex items-center gap-1"><Award className="h-3.5 w-3.5" /> {artisan.years} years of experience</span>
              <Rating value={artisan.rating} count={artisan.reviews} />
              <span>{formatNumber(artisan.followers)} followers</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <FollowButton name={artisan.name} />
            <MessageButton name={artisan.name} />
            <ShareButton />
          </div>
        </div>

        <div className="mt-10 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-lg font-semibold mb-3">About {artisan.name}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{artisan.story}</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-4">Gallery</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {artisan.galleryGradients.map((gradient, i) => (
                  <div key={i} className={`aspect-square rounded-lg bg-gradient-to-br ${gradient}`} />
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-4">Products by {artisan.name}</h2>
              {products.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No products listed yet.</p>
              )}
            </section>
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
