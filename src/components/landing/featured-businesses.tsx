"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/shared/rating";
import { featuredBusinesses } from "@/lib/mock-data";

export function FeaturedBusinesses() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container">
        <div className="flex items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Featured local businesses</h2>
            <p className="mt-2 text-muted-foreground">Trusted shops and service providers near you.</p>
          </div>
          <Button variant="ghost" className="hidden sm:inline-flex gap-1.5" asChild>
            <Link href="/explore?type=businesses">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredBusinesses.map((biz, i) => (
            <motion.div
              key={biz.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
            >
              <Link
                href={`/business/${biz.slug}`}
                className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden transition-all hover:shadow-elevated hover:-translate-y-1"
              >
                <div className={`h-32 bg-gradient-to-br ${biz.gradient} flex items-end p-4`}>
                  <Badge className="border-0 bg-white/90 text-slate-800 gap-1">
                    <Navigation className="h-3 w-3" /> {biz.distanceKm} km away
                  </Badge>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-sm">{biz.name}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{biz.category}</p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                    <MapPin className="h-3 w-3" /> {biz.location}
                  </p>
                  <div className="mt-3">
                    <Rating value={biz.rating} count={biz.reviews} />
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
