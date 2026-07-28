import type { Metadata } from "next";
import Link from "next/link";
import { Users, MapPin, Sparkles, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { platformStats } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "About us" };

const values = [
  {
    icon: MapPin,
    title: "Local first",
    description: "We surface sellers within your own city or neighbourhood before anything else — proximity matters.",
  },
  {
    icon: Heart,
    title: "Fair to sellers",
    description: "Transparent commission, fast payouts, and tools built for people running a small business, not a warehouse.",
  },
  {
    icon: Sparkles,
    title: "Craft over volume",
    description: "We celebrate artisans and independent shops rather than optimising purely for the lowest price.",
  },
  {
    icon: Users,
    title: "Community driven",
    description: "Reviews, follows, and direct messaging keep every transaction personal, not anonymous.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="container py-16 sm:py-20 text-center">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
          Helping India shop local, one neighbourhood at a time.
        </h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-balance">
          Local Connect began with a simple idea: the best products and services are often a few streets away —
          they just need a better way to be found. We built a marketplace where artisans, shops, and service
          providers can be discovered, followed, and supported directly by their own community.
        </p>
      </section>

      <section className="border-t border-border">
        <div className="container py-14 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {platformStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-semibold tracking-tight font-mono">
                {"decimals" in stat
  ? stat.value.toFixed(stat.decimals)
  : formatNumber(stat.value)}
                {stat.suffix}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="container py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-center">What we stand for</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-sm">{v.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="container py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Want to sell on Local Connect?</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Whether you're an artisan with a craft to share or a business serving your neighbourhood, we'd love to
            have you on the platform.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button asChild>
              <Link href="/register?role=artisan">Become an artisan</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/register?role=business">List your business</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
