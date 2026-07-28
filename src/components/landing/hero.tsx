"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const rotatingWords = ["artisans", "shops", "services", "makers", "studios"];

export function Hero() {
  const [wordIndex, setWordIndex] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-hero-radial">
      <div className="absolute inset-0 bg-grid-slate [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_40%,transparent_100%)]" />

      <div className="container relative pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="outline" className="mb-6 gap-1.5 py-1.5 px-3 border-primary-200 bg-primary-50/60 text-primary-700">
              <TrendingUp className="h-3.5 w-3.5" />
              18,400+ local sellers already on Local Connect
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-balance"
          >
            Discover local{" "}
            <span className="relative inline-block h-[1.1em] w-[7ch] sm:w-[7.5ch] align-bottom overflow-hidden">
              {rotatingWords.map((word, i) => (
                <motion.span
                  key={word}
                  className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent"
                  initial={false}
                  animate={{
                    y: i === wordIndex ? 0 : i < wordIndex ? -40 : 40,
                    opacity: i === wordIndex ? 1 : 0,
                  }}
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <br className="hidden sm:block" />
            near you.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto text-balance"
          >
            From handwoven silk to your neighbourhood tailor — find, follow,
            and buy directly from the makers and shops in your city.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 mx-auto max-w-xl"
          >
            <form action="/search" className="flex flex-col sm:flex-row items-stretch gap-2 rounded-2xl border border-border bg-card p-2 shadow-elevated">
              <div className="relative flex-1 flex items-center">
                <Search className="absolute left-3.5 h-4.5 w-4.5 text-muted-foreground" />
                <Input
                  name="q"
                  placeholder="Search 'handmade pottery' or 'tailor near me'"
                  className="h-12 border-0 shadow-none pl-10 bg-transparent focus-visible:ring-0"
                />
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-3 text-sm text-muted-foreground border-l border-border">
                <MapPin className="h-4 w-4" />
                Kanpur
              </div>
              <Button type="submit" size="lg" className="h-12 gap-2">
                Search
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground">
              <span>Popular:</span>
              {["Banarasi sarees", "Blue pottery", "Home tailoring", "Ayurvedic wellness"].map((tag) => (
                <Link
                  key={tag}
                  href={`/explore?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-border px-2.5 py-1 hover:bg-muted hover:text-foreground transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
