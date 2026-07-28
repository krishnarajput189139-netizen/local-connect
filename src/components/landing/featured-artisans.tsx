"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, BadgeCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Rating } from "@/components/shared/rating";
import { featuredArtisans } from "@/lib/mock-data";
import { initials, formatNumber } from "@/lib/utils";

export function FeaturedArtisans() {
  return (
    <section className="py-20 sm:py-24 bg-muted/30 border-y border-border">
      <div className="container">
        <div className="flex items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Featured artisans</h2>
            <p className="mt-2 text-muted-foreground">Master craftspeople carrying forward generations of skill.</p>
          </div>
          <Button variant="ghost" className="hidden sm:inline-flex gap-1.5" asChild>
            <Link href="/explore?type=artisans">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredArtisans.map((artisan, i) => (
            <motion.div
              key={artisan.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
