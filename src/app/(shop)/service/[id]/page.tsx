import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, MapPin, ShieldCheck, CalendarClock } from "lucide-react";
import { Breadcrumbs } from "@/components/shop/breadcrumbs";
import { ServiceCard } from "@/components/shop/listing-card";
import { BookServiceButton } from "@/components/shop/add-to-cart";
import { Rating } from "@/components/shared/rating";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getServiceById, serviceCatalog, businessProfiles, sampleReviews, getCategoryBySlug } from "@/lib/catalog";
import { formatCurrency, initials } from "@/lib/utils";

export function generateStaticParams() {
  return serviceCatalog.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);
  return { title: service ? service.name : "Service not found" };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) notFound();

  const seller = businessProfiles[service.sellerSlug];
  const category = getCategoryBySlug(service.categorySlug);
  const related = serviceCatalog.filter((s) => s.categorySlug === service.categorySlug && s.id !== service.id).slice(0, 4);

  return (
    <div className="container py-8 sm:py-10">
      <Breadcrumbs
        items={[
          { label: "Explore", href: "/explore" },
          ...(category ? [{ label: category.name, href: `/categories/${category.slug}` }] : []),
          { label: service.name },
        ]}
      />

      <div className="mt-6 grid lg:grid-cols-2 gap-10">
        <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${service.gradient} flex items-end p-6`}>
          <Badge className="border-0 bg-white/90 text-slate-800 gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {service.duration} minutes
          </Badge>
        </div>

        <div>
          <Badge variant="secondary" className="mb-3">Service</Badge>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{service.name}</h1>

          <Link href={`/business/${service.sellerSlug}`} className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            by <span className="font-medium text-foreground">{service.sellerName}</span>
          </Link>

          <div className="mt-3 flex items-center gap-3">
            <Rating value={service.rating} count={service.reviews} size="md" />
            {category && (
              <Link href={`/categories/${category.slug}`} className="text-xs text-muted-foreground hover:text-foreground border-l border-border pl-3">
                {category.name}
              </Link>
            )}
          </div>

          <div className="mt-5">
            <span className="text-3xl font-semibold tracking-tight">{formatCurrency(service.price)}</span>
            <span className="text-sm text-muted-foreground ml-1">/ session</span>
          </div>

          <p className="mt-5 text-sm text-muted-foreground leading-relaxed">{service.description}</p>

          <div className="mt-6">
            <BookServiceButton name={service.name} />
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2.5">
              <CalendarClock className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Flexible scheduling</p>
                <p className="text-muted-foreground text-xs mt-0.5">Choose a slot that works for you</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Verified provider</p>
                <p className="text-muted-foreground text-xs mt-0.5">Reviewed by real local customers</p>
              </div>
            </div>
          </div>

          {seller && (
            <Link
              href={`/business/${seller.slug}`}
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
          <h2 className="text-lg font-semibold mb-5">Similar services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
