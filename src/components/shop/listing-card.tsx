import Link from "next/link";
import { MapPin, BadgeCheck, Navigation, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/shared/rating";
import { formatCurrency, formatNumber, initials } from "@/lib/utils";
import type { CatalogProduct, CatalogService, ArtisanProfile, BusinessProfile } from "@/lib/catalog";

export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group block rounded-2xl border border-border bg-card overflow-hidden transition-all hover:shadow-elevated hover:-translate-y-1"
    >
      <div className={`relative h-40 bg-gradient-to-br ${product.gradient}`}>
        {product.originalPrice && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-accent-700">
            {Math.round((1 - product.price / product.originalPrice) * 100)}% off
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-destructive">
            Out of stock
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium text-sm leading-snug line-clamp-2 h-10">{product.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">by {product.sellerName}</p>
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
  );
}

export function ServiceCard({ service }: { service: CatalogService }) {
  return (
    <Link
      href={`/service/${service.id}`}
      className="group block rounded-2xl border border-border bg-card overflow-hidden transition-all hover:shadow-elevated hover:-translate-y-1"
    >
      <div className={`h-32 bg-gradient-to-br ${service.gradient} flex items-end p-4`}>
        <Badge className="border-0 bg-white/90 text-slate-800 gap-1">
          <Clock className="h-3 w-3" /> {service.duration} min
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-sm leading-snug line-clamp-2 h-10">{service.name}</h3>
        <p className="text-xs text-muted-foreground mt-1">by {service.sellerName}</p>
        <div className="flex items-center justify-between mt-2.5">
          <span className="font-semibold text-sm">{formatCurrency(service.price)}</span>
          <Rating value={service.rating} count={service.reviews} size="sm" />
        </div>
      </div>
    </Link>
  );
}

export function ArtisanCard({ artisan }: { artisan: ArtisanProfile }) {
  return (
    <Link
      href={`/artisan/${artisan.slug}`}
      className="group block rounded-2xl border border-border bg-card overflow-hidden transition-all hover:shadow-elevated hover:-translate-y-1"
    >
      <div className={`h-28 bg-gradient-to-br ${artisan.gradient} relative`}>
        <div className="absolute -bottom-7 left-5 h-14 w-14 rounded-full bg-card border-4 border-card flex items-center justify-center font-semibold text-sm shadow-soft">
          <span className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${artisan.gradient} text-white`}>
            {initials(artisan.name)}
          </span>
        </div>
      </div>
      <div className="pt-10 px-5 pb-5">
        <div className="flex items-center gap-1.5">
          <h3 className="font-semibold text-sm">{artisan.name}</h3>
          {artisan.verified && <BadgeCheck className="h-3.5 w-3.5 text-primary fill-primary-100" />}
        </div>
        <p className="text-sm text-muted-foreground mt-0.5">{artisan.craft}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
          <MapPin className="h-3 w-3" /> {artisan.location} · {artisan.years} yrs experience
        </p>
        <div className="flex items-center justify-between mt-3">
          <Rating value={artisan.rating} count={artisan.reviews} />
          <span className="text-xs text-muted-foreground">{formatNumber(artisan.followers)} followers</span>
        </div>
      </div>
    </Link>
  );
}

export function BusinessCard({ business }: { business: BusinessProfile }) {
  return (
    <Link
      href={`/business/${business.slug}`}
      className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all hover:shadow-elevated hover:-translate-y-1"
    >
      <div className={`h-32 bg-gradient-to-br ${business.gradient} flex items-end p-4`}>
        <Badge className="border-0 bg-white/90 text-slate-800 gap-1">
          <Navigation className="h-3 w-3" /> {business.distanceKm} km away
        </Badge>
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-sm">{business.name}</h3>
        <p className="text-sm text-muted-foreground mt-0.5">{business.category}</p>
        <p className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
          <MapPin className="h-3 w-3" /> {business.location}
        </p>
        <div className="mt-3">
          <Rating value={business.rating} count={business.reviews} />
        </div>
      </div>
    </Link>
  );
}
