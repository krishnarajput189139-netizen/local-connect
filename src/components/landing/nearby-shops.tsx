"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Navigation, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { nearbyShops } from "@/lib/mock-data";

export function NearbyShops() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2">
            <Badge variant="outline" className="mb-4 border-secondary-200 bg-secondary-50 text-secondary-700">
              <Navigation className="h-3.5 w-3.5 mr-1" /> Live location
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-balance">
              What's open near you, right now.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Local Connect uses your location to surface shops and artisans
              within walking distance — with real-time open/closed status.
            </p>
            <Button className="mt-6 gap-1.5" asChild>
              <Link href="/explore?view=map">
                Open map view <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="lg:col-span-3">
            <div className="relative rounded-2xl border border-border bg-gradient-to-br from-primary-50 to-secondary-50 p-6 sm:p-8 overflow-hidden">
              <div className="absolute inset-0 bg-grid-slate opacity-40" />
              <div className="relative grid sm:grid-cols-2 gap-3">
                {nearbyShops.map((shop, i) => (
                  <motion.div
                    key={shop.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    className="rounded-xl bg-card border border-border p-4 shadow-soft"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-sm">{shop.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{shop.category}</p>
                      </div>
                      <span
                        className={`shrink-0 h-2 w-2 rounded-full mt-1.5 ${
                          shop.openNow ? "bg-success" : "bg-muted-foreground/40"
                        }`}
                      />
                    </div>
                    <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {shop.distanceKm} km
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {shop.openNow ? "Open now" : "Closed"}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
