import type { Metadata } from "next";
import Link from "next/link";
import { Search, MessageCircle, Package, Store, ClipboardCheck, IndianRupee, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "How It Works" };

const buyerSteps = [
  { icon: Search, title: "Discover", description: "Search by craft, category, or what's nearby — filter by rating, distance, and price to find the right seller." },
  { icon: MessageCircle, title: "Connect", description: "Message the artisan or business directly. Ask about customisation, materials, or timelines before you buy." },
  { icon: Package, title: "Receive", description: "Pay securely, track your order in real time, and get it delivered — or scheduled, for services." },
];

const sellerSteps = [
  { icon: Store, title: "Create your profile", description: "Sign up as an artisan or business and tell your story — craft, location, and years of experience." },
  { icon: ClipboardCheck, title: "Get verified", description: "Submit a quick verification (ID or business proof) so buyers know you're a trusted local seller." },
  { icon: IndianRupee, title: "List & get paid", description: "Publish products or services, receive orders, and get paid out weekly to your bank account." },
];

export default function HowItWorksPage() {
  return (
    <div>
      <section className="container py-16 sm:py-20 text-center">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">How Local Connect works</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-balance">
          Whether you're looking to buy from local makers or start selling yourself, here's what to expect.
        </p>
      </section>

      <section className="border-t border-border">
        <div className="container py-16 sm:py-20">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-center">For buyers</h2>
          <p className="mt-2 text-muted-foreground text-center">Three steps from discovery to doorstep.</p>

          <div className="relative mt-12 grid sm:grid-cols-3 gap-8 sm:gap-6">
            <div className="hidden sm:block absolute top-7 left-[16.5%] right-[16.5%] h-px bg-border" />
            {buyerSteps.map((step) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600 border border-primary-100">
                  <step.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-[26ch]">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild>
              <Link href="/explore">Start exploring <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="container py-16 sm:py-20">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-center">For sellers</h2>
          <p className="mt-2 text-muted-foreground text-center">From sign-up to your first sale in three steps.</p>

          <div className="relative mt-12 grid sm:grid-cols-3 gap-8 sm:gap-6">
            <div className="hidden sm:block absolute top-7 left-[16.5%] right-[16.5%] h-px bg-border" />
            {sellerSteps.map((step) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-secondary-50 text-secondary-600 border border-secondary-100 bg-card">
                  <step.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-[26ch]">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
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
